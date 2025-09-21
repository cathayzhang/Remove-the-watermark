// 密码验证
function checkPassword() {
    const password = document.getElementById('password-input').value;
    if (password === '123456') {
        document.getElementById('password-section').style.display = 'none';
        document.getElementById('main-section').style.display = 'block';
    } else {
        alert('密码错误，请重新输入！');
    }
}

// 提取链接并解析
function extractAndParse() {
    const inputText = document.getElementById('link-input').value;
    
    // 使用正则表达式提取http或https链接
    const urlRegex = /https?:\/\/[^\s]+/g;
    const matches = inputText.match(urlRegex);
    
    if (!matches || matches.length === 0) {
        showError('未检测到有效的链接');
        return;
    }
    
    const videoUrl = matches[0];
    parseVideo(videoUrl);
}

// 解析视频信息
async function parseVideo(url) {
    showLoading(true);
    hideError();
    
    try {
        // 构建API请求URL
        const apiUrl = `https://api.guijianpan.com/waterRemoveDetail/xxmQsyByAk?ak=21924d1ae484453f97742bd4d080de85&link=${encodeURIComponent(url)}`;
        
        const response = await fetch(apiUrl);
        const data = await response.json();
        
        if (data.code === '10000' && data.content.success) {
            displayResult(data.content);
        } else {
            showError('解析失败：' + (data.msg || '未知错误'));
        }
    } catch (error) {
        showError('网络请求失败：' + error.message);
    } finally {
        showLoading(false);
    }
}

// 显示解析结果
function displayResult(content) {
    document.getElementById('title').textContent = content.title;
    
    // 显示封面预览
    const coverPreview = document.getElementById('cover-preview');
    if (content.cover) {
        coverPreview.innerHTML = `<img src="${content.cover}" alt="封面预览">`;
    } else {
        coverPreview.innerHTML = '无封面图片';
    }
    
    // 存储视频和封面URL供下载使用
    window.currentVideoUrl = content.url;
    window.currentCoverUrl = content.cover;
    
    document.getElementById('result-section').style.display = 'block';
}

// 下载视频
function downloadVideo() {
    if (!window.currentVideoUrl) {
        showError('没有可下载的视频');
        return;
    }
    
    const link = document.createElement('a');
    link.href = window.currentVideoUrl;
    link.download = 'video.mp4';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

// 下载封面
function downloadCover() {
    if (!window.currentCoverUrl) {
        showError('没有可下载的封面');
        return;
    }
    
    const link = document.createElement('a');
    link.href = window.currentCoverUrl;
    link.download = 'cover.jpg';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

// 辅助函数
function showError(message) {
    const errorDiv = document.getElementById('error-message');
    errorDiv.textContent = message;
    errorDiv.style.display = 'block';
}

function hideError() {
    document.getElementById('error-message').style.display = 'none';
}

function showLoading(show) {
    document.getElementById('loading').style.display = show ? 'block' : 'none';
}

// 回车键触发密码验证
document.getElementById('password-input').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        checkPassword();
    }
});