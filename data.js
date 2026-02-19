const bookData = [
    // --- BÌA TRƯỚC ---
    {
        type: "cover",
        title: "Nhật Ký Tình Yêu",
        subtitle: "Hành trình của chúng mình",
        // Ảnh bìa vẫn dùng khung mặc định của bìa
        img: "https://images.unsplash.com/photo-1518199266791-5375a83190b7?w=800"
    },
    // --- TRANG 1: LỜI MỞ ĐẦU ---
    {
        type: "text",
        title: "Lời Mở Đầu",
        // Trang này chỉ có chữ, màu chữ giờ đã đậm hơn rất nhiều
        content: "Trái đất có hơn 8 tỷ người, nhưng không hiểu sao anh lại may mắn gặp được em. Cuốn sổ này là nơi cất giữ những khoảnh khắc đẹp nhất từ ngày đầu tiên chúng ta thuộc về nhau.<br><br>Cảm ơn em vì đã đến, đã nán lại và đã yêu anh. Từng trang giấy này là từng nhịp đập của trái tim anh dành cho em."
    },
    // --- TRANG 2: NGÀY ĐẦU TIÊN ---
    {
        type: "story",
        title: "Ngày Đầu Gặp Gỡ",
        img: "https://images.unsplash.com/photo-1476900543704-4312b78632f8?w=800",
        frameType: "polaroid", // CHỌN KIỂU KHUNG Ở ĐÂY (polaroid, circle, ornate, torn)
        content: "Nhớ ngày hôm đó, nụ cười của em đã làm bừng sáng cả một góc phố. Anh vẫn còn nhớ như in cảm giác bối rối, ngượng ngùng khi lần đầu tiên nắm lấy bàn tay nhỏ bé ấy. Mọi thứ xung quanh như dừng lại, chỉ còn tiếng tim đập thình thịch..."
    },
    // --- TRANG 3: KỶ NIỆM ĐẸP ---
    {
        type: "story",
        title: "Khoảnh Khắc Ngọt Ngào",
        img: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=800",
        frameType: "circle", // Thử kiểu khung tròn cho lãng mạn
        content: "Hạnh phúc đôi khi không phải là những điều lớn lao, mà chỉ là cùng nhau nấu một bữa ăn ngon, cuộn tròn xem một bộ phim vào ngày mưa, hay đơn giản là tựa vai nhau đọc một cuốn sách. Dù đi đâu, làm gì, chỉ cần có em bên cạnh, nơi đó chính là thiên đường."
    },
    // --- TRANG 4: CHUYẾN ĐI XA ---
    {
        type: "story",
        title: "Cùng Nhau Đi Trốn",
        img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800",
        frameType: "ornate", // Kiểu khung hoa văn sang trọng cho ảnh du lịch
        content: "Những chuyến đi xa đã giúp chúng ta hiểu nhau nhiều hơn. Cùng nhau ngắm hoàng hôn trên biển, lạc bước trong những khu phố cổ, và thưởng thức những món ăn lạ lẫm. Thế giới rộng lớn là thế, nhưng trong mắt anh chỉ có hình bóng của em."
    },
     // --- TRANG 5: MỘT TẤM ẢNH CŨ ---
     {
        type: "story",
        title: "Kỷ Vật Thời Gian",
        img: "https://images.unsplash.com/photo-1535295972055-1c762f4483e5?w=800",
        frameType: "torn", // Kiểu khung rách mép cho cảm giác hoài cổ
        content: "Tấm ảnh này tuy đã cũ, màu sắc cũng phai nhạt đi ít nhiều, nhưng kỷ niệm về ngày hôm đó thì vẫn còn vẹn nguyên. Đó là minh chứng cho tình yêu bền bỉ của chúng ta qua năm tháng."
    },
    // --- TRANG 6: ALBUM ẢNH GALLERY ---
    {
        type: "gallery",
        title: "Bộ Sưu Tập Hạnh Phúc",
        // Các ảnh trong gallery sẽ tự động được lồng vào khung polaroid nhỏ
        images: [
            "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=400",
            "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=400",
            "https://images.unsplash.com/photo-1494774157365-9e04c6720e47?w=400",
            "https://images.unsplash.com/photo-1494972308805-463bc619d34e?w=400",
            "https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?w=400",
            "https://images.unsplash.com/photo-1518895949257-7611c4224e75?w=400"
        ]
    },
    // --- BÌA SAU (GIỮ NGUYÊN) ---
    {
        type: "cover-back",
        title: "Mãi Yêu ❤️",
        subtitle: "To be continued..."
    }
];