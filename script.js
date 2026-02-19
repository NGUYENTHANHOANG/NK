document.addEventListener("DOMContentLoaded", () => {
    const bookEl = document.getElementById("book");
    const totalLeaves = Math.ceil(bookData.length / 2);
    let currentLeaf = 0; 
    const leaves = [];
    
    // Khai báo biến âm thanh
    const bgMusic = document.getElementById("bg-music");
    const flipSound = document.getElementById("flip-sound");
    let isMusicPlaying = false;

    // Chỉnh âm lượng
    if (bgMusic) bgMusic.volume = 0.4;
    if (flipSound) flipSound.volume = 0.8;

    function buildContent(data) {
        if (!data) return ''; 
        let html = '';

        // 1. TRANG BÌA
        if (data.type === 'cover' || data.type === 'cover-back') {
            html = `
                <div style="display: flex; flex-direction: column; justify-content: center; align-items: center; height: 100%;">
                    <h1>${data.title}</h1>
                    <p style="color: #fff; font-size: 1.6rem; letter-spacing: 3px; border-top: 1px solid #cfb56b; border-bottom: 1px solid #cfb56b; padding: 10px 0; margin-top: 10px; font-weight: bold;">${data.subtitle}</p>
                    ${data.img ? `<div class="cover-frame"><img src="${data.img}"></div>` : ''}
                </div>
            `;
        } 
        // 2. ALBUM ẢNH
        else if (data.type === 'gallery') {
            let imgs = data.images.map((src) => {
                let rotation = Math.floor(Math.random() * 7) - 3; 
                return `<div class="gallery-item" style="--r: ${rotation}deg"><img src="${src}"></div>`;
            }).join('');
            html = `<h2>${data.title}</h2><div class="divider"></div><div class="gallery-grid">${imgs}</div>`;
        } 
        // 3. TRANG NỘI DUNG (CÓ TỰ ĐỘNG CANH KÍCH CỠ CHỮ)
        else {
            let imageHTML = '';
            if (data.img) {
                let frameClass = data.frameType ? `frame-${data.frameType}` : 'frame-polaroid';
                let rotation = Math.floor(Math.random() * 5) - 2; 
                imageHTML = `<div class="${frameClass}" style="--rotation: ${rotation}deg"><img src="${data.img}" class="scrapbook-img"></div>`;
            }

            // THUẬT TOÁN TỰ ĐỘNG CÂN CHỈNH KÍCH CỠ CHỮ THEO ĐỘ DÀI
            let textLength = data.content ? data.content.length : 0;
            let dynamicFontSize = "1.5rem"; // Mặc định nếu viết rất dài (trên 350 ký tự)
            
            if (textLength < 100) {
                dynamicFontSize = "2.8rem"; // Rất ít chữ -> Chữ khổng lồ
            } else if (textLength < 250) {
                dynamicFontSize = "2.2rem"; // Chữ vừa vừa -> To vừa
            } else if (textLength < 400) {
                dynamicFontSize = "1.8rem"; // Chữ khá nhiều -> Cỡ tiêu chuẩn
            }

            html = `
                <h2>${data.title}</h2>
                <div class="divider"></div>
                ${imageHTML}
                
                <div style="
                    margin-top: 20px; 
                    font-size: ${dynamicFontSize}; 
                    color: #000000; 
                    font-weight: 900; 
                    text-align: left; 
                    line-height: 1.6; 
                    letter-spacing: 0px; 
                    word-spacing: normal;">
                    ${data.content}
                </div>
            `;
        }
        return html;
    }

    // Lắp ráp sách
    for (let i = 0; i < totalLeaves; i++) {
        const frontData = bookData[i * 2];
        const backData = bookData[i * 2 + 1];
        const leaf = document.createElement("div");
        leaf.className = "paper";
        leaf.id = `leaf-${i}`;
        leaf.style.zIndex = totalLeaves - i; 

        let frontClass = frontData && (frontData.type === 'cover' || frontData.type === 'cover-back') ? 'front page-cover' : 'front';
        let backClass = backData && (backData.type === 'cover' || backData.type === 'cover-back') ? 'back page-cover' : 'back';

        leaf.innerHTML = `
            <div class="${frontClass}">${buildContent(frontData)}</div>
            <div class="${backClass}">${buildContent(backData)}</div>
        `;
        bookEl.appendChild(leaf);
        leaves.push(leaf);
    }

    function updateBookCenter() {
        if (currentLeaf === 0) bookEl.style.transform = "translateX(-25%)";
        else if (currentLeaf === totalLeaves) bookEl.style.transform = "translateX(25%)";
        else bookEl.style.transform = "translateX(0)";
    }

    // Tiếng lật sách
    function playFlipSound() {
        if (flipSound) {
            flipSound.currentTime = 0;
            flipSound.play().catch(e => {}); 
        }
    }

    window.flipNext = function() {
        if (currentLeaf >= totalLeaves) return;
        playFlipSound(); 
        const leaf = leaves[currentLeaf];
        leaf.classList.add("flipped");
        setTimeout(() => { leaf.style.zIndex = currentLeaf + 1; }, 500);
        currentLeaf++;
        updateBookCenter();
    };

    window.flipPrev = function() {
        if (currentLeaf <= 0) return;
        playFlipSound(); 
        currentLeaf--;
        const leaf = leaves[currentLeaf];
        leaf.classList.remove("flipped");
        setTimeout(() => { leaf.style.zIndex = totalLeaves - currentLeaf; }, 500);
        updateBookCenter();
    };

    // Nút bật/tắt nhạc
    window.toggleMusic = function() {
        if (!bgMusic) return;
        if (isMusicPlaying) {
            bgMusic.pause();
            document.getElementById("music-btn").innerText = "🔇 Bật Nhạc";
        } else {
            bgMusic.play();
            document.getElementById("music-btn").innerText = "🎵 Tắt Nhạc";
        }
        isMusicPlaying = !isMusicPlaying;
    };

    // Click lần đầu tự phát nhạc
    document.body.addEventListener('click', function() {
        if (!isMusicPlaying && bgMusic) {
            window.toggleMusic();
        }
    }, { once: true });

    updateBookCenter();
});