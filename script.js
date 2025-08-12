// 获取DOM元素
const imageUpload = document.getElementById('imageUpload');
const fileName = document.getElementById('fileName');
const subtitleHeight = document.getElementById('subtitleHeight');
const fontSize = document.getElementById('fontSize');
const fontColor = document.getElementById('fontColor');
const outlineColor = document.getElementById('outlineColor');
const fontFamily = document.getElementById('fontFamily');
const fontWeight = document.getElementById('fontWeight');
const subtitleText = document.getElementById('subtitleText');
const generateBtn = document.getElementById('generateBtn');
const downloadBtn = document.getElementById('downloadBtn');
const previewCanvas = document.getElementById('previewCanvas');
const ctx = previewCanvas.getContext('2d');

// 全局变量
let originalImage = null;

// 事件监听器
imageUpload.addEventListener('change', handleImageUpload);
generateBtn.addEventListener('click', generateImage);
downloadBtn.addEventListener('click', downloadImage);

// 实时预览事件监听器
subtitleHeight.addEventListener('input', updatePreview);
fontSize.addEventListener('input', updatePreview);
fontColor.addEventListener('input', updatePreview);
outlineColor.addEventListener('input', updatePreview);
fontFamily.addEventListener('change', updatePreview);
fontWeight.addEventListener('change', updatePreview);
subtitleText.addEventListener('input', updatePreview);

// 处理图片上传
function handleImageUpload(event) {
    const file = event.target.files[0];
    if (file) {
        fileName.textContent = file.name;
        
        const reader = new FileReader();
        reader.onload = function(e) {
            const img = new Image();
            img.onload = function() {
                originalImage = img;
                updatePreview();
            };
            img.src = e.target.result;
        };
        reader.readAsDataURL(file);
    } else {
        fileName.textContent = '未选择文件';
        originalImage = null;
        updatePreview();
    }
}

// 更新预览
function updatePreview() {
    if (!originalImage) {
        // 清空画布
        previewCanvas.width = 800;
        previewCanvas.height = 400;
        ctx.fillStyle = '#f0f0f0';
        ctx.fillRect(0, 0, previewCanvas.width, previewCanvas.height);
        ctx.fillStyle = '#999';
        ctx.font = '16px 微软雅黑';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('请上传图片', previewCanvas.width/2, previewCanvas.height/2);
        return;
    }
    
    // 获取字幕文本行
    const textLines = subtitleText.value.split('\n').filter(line => line.trim() !== '');
    
    // 计算画布尺寸
    const subtitleHeightValue = parseInt(subtitleHeight.value);
    previewCanvas.width = originalImage.width;
    previewCanvas.height = originalImage.height + subtitleHeightValue * textLines.length;
    
    // 绘制原图
    ctx.drawImage(originalImage, 0, 0);
    
    // 获取字幕设置
    const size = parseInt(fontSize.value);
    const color = fontColor.value;
    const outline = outlineColor.value;
    const family = fontFamily.value;
    const weight = fontWeight.value;
    
    if (textLines.length > 0) {
        // 设置字体样式
        ctx.font = `${weight} ${size}px ${family}`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        
        // 为每行文字绘制独立的背景和文字
        const lineHeight = parseInt(subtitleHeight.value);
        textLines.forEach((line, index) => {
            const y = originalImage.height + lineHeight * (index + 0.5);
            
            // 从原图切割出与文字等高的图片条带
            ctx.drawImage(
                originalImage, 
                0, originalImage.height - lineHeight, originalImage.width, lineHeight,  // 源图片的切割区域
                0, originalImage.height + lineHeight * index, originalImage.width, lineHeight  // 目标绘制区域
            );
            
            // 为切割后的图片条带创建半透明遮罩
            ctx.fillStyle = 'rgba(0, 0, 0, 0.3)';
            ctx.fillRect(0, originalImage.height + lineHeight * index, originalImage.width, lineHeight);
            
            // 绘制文字轮廓
            ctx.strokeStyle = outline;
            ctx.lineWidth = 4;
            ctx.strokeText(line, originalImage.width / 2, y);
            
            // 绘制文字
            ctx.fillStyle = color;
            ctx.fillText(line, originalImage.width / 2, y);
        });
    }
    
    // 启用生成按钮
    generateBtn.disabled = false;
}

// 生成图片
function generateImage() {
    if (!originalImage) {
        alert('请先上传图片');
        return;
    }
    
    // 更新预览（确保最新效果）
    updatePreview();
    
    // 启用下载按钮
    downloadBtn.disabled = false;
    
    alert('图片生成成功！');
}

// 下载图片
function downloadImage() {
    if (!originalImage) return;
    
    const link = document.createElement('a');
    link.download = 'subtitle-image.png';
    link.href = previewCanvas.toDataURL('image/png');
    link.click();
}

// 初始化
window.addEventListener('load', () => {
    updatePreview();
});