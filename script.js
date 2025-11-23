document.addEventListener('DOMContentLoaded', () => {
    // Elements
    const promptInput = document.getElementById('promptInput');
    const dropZone = document.getElementById('dropZone');
    const imageInput = document.getElementById('imageInput');
    const imagePreviewContainer = document.getElementById('imagePreviewContainer');
    const imagePreview = document.getElementById('imagePreview');
    const removeImageBtn = document.getElementById('removeImageBtn');
    const generateBtn = document.getElementById('generateBtn');
    const progressBar = document.getElementById('progressBar');
    const videoPlaceholder = document.getElementById('videoPlaceholder');
    const loader = document.getElementById('loader');
    const emptyState = document.getElementById('emptyState');
    const resultVideo = document.getElementById('resultVideo');
    const downloadBtn = document.getElementById('downloadBtn');
    const shareBtn = document.getElementById('shareBtn');
    const statusBadge = document.getElementById('statusBadge');
    
    // State
    let isGenerating = false;
    let uploadedImage = null;

    // Image Upload Handling
    dropZone.addEventListener('click', () => imageInput.click());

    dropZone.addEventListener('dragover', (e) => {
        e.preventDefault();
        dropZone.style.borderColor = 'var(--primary)';
    });

    dropZone.addEventListener('dragleave', () => {
        dropZone.style.borderColor = 'var(--glass-border)';
    });

    dropZone.addEventListener('drop', (e) => {
        e.preventDefault();
        dropZone.style.borderColor = 'var(--glass-border)';
        const file = e.dataTransfer.files[0];
        handleImageFile(file);
    });

    imageInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        handleImageFile(file);
    });

    function handleImageFile(file) {
        if (file && file.type.startsWith('image/')) {
            const reader = new FileReader();
            reader.onload = (e) => {
                uploadedImage = e.target.result;
                imagePreview.src = uploadedImage;
                imagePreviewContainer.style.display = 'block';
                document.getElementById('uploadPlaceholder').style.display = 'none';
            };
            reader.readAsDataURL(file);
        }
    }

    removeImageBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        uploadedImage = null;
        imagePreview.src = '';
        imagePreviewContainer.style.display = 'none';
        document.getElementById('uploadPlaceholder').style.display = 'block';
        imageInput.value = '';
    });

    // Generation Logic
    generateBtn.addEventListener('click', async () => {
        if (isGenerating) return;

        const prompt = promptInput.value.trim();
        if (!prompt) {
            alert('Please enter a prompt or JSON configuration.');
            return;
        }

        startGeneration();

        // Simulate API call and generation time
        const duration = 5000; // 5 seconds mock generation
        const interval = 50;
        let progress = 0;

        const timer = setInterval(() => {
            progress += (interval / duration) * 100;
            progressBar.style.width = `${Math.min(progress, 100)}%`;

            if (progress >= 100) {
                clearInterval(timer);
                finishGeneration();
            }
        }, interval);
    });

    function startGeneration() {
        isGenerating = true;
        generateBtn.disabled = true;
        downloadBtn.disabled = true;
        shareBtn.disabled = true;
        
        // UI Updates
        videoPlaceholder.style.display = 'flex';
        resultVideo.style.display = 'none';
        emptyState.style.display = 'none';
        loader.style.display = 'block';
        statusBadge.textContent = 'Generating...';
        statusBadge.style.color = '#fbbf24'; // Warning color
        statusBadge.style.borderColor = '#fbbf24';
    }

    function finishGeneration() {
        isGenerating = false;
        generateBtn.disabled = false;
        downloadBtn.disabled = false;
        shareBtn.disabled = false;
        progressBar.style.width = '0%';

        // UI Updates
        loader.style.display = 'none';
        videoPlaceholder.style.display = 'none';
        resultVideo.style.display = 'block';
        
        // Set mock video source (using a reliable placeholder video)
        // Using a sample video from a public CDN
        resultVideo.src = 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4';
        resultVideo.play();

        statusBadge.textContent = 'Completed';
        statusBadge.style.color = '#4ade80'; // Success color
        statusBadge.style.borderColor = '#4ade80';
    }

    // Download Handler
    downloadBtn.addEventListener('click', () => {
        const a = document.createElement('a');
        a.href = resultVideo.src;
        a.download = 'veo3_generated_video.mp4';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
    });

    // Share Handler (Mock)
    shareBtn.addEventListener('click', () => {
        alert('Share link copied to clipboard!');
    });
});
