onload = () => {
      setTimeout(() => {
        document.body.classList.remove("not-loaded");

        // Bài thơ lục bát (ví dụ)
        const poemLines = [
          "Gặp được em con tim bối rối",  // 6 chữ
          "Câu thương nàng biết nói sao đây", // 8 chữ
          "Trên trời có triệu đám mây",   // 6 chữ
          "Dưới đất có kẻ đắm say vì nàng", // 8 chữ
          "Trời xanh mây trắng náng vàng",   // 6 chữ
          "Tình yêu sét đánh làm chàng liêu xiêu", // 8 chữ
          "Chữ tình nàng bán bao nhiêu",   // 6 chữ
          "Để ta mua lại rồi yêu cả đời" // 8 chữ
        ];

        const poemElement = document.getElementById('title');
        let lineIndex = 0;

        function appendLine() {
          if (lineIndex < poemLines.length) {
            const line = poemLines[lineIndex];
            const lineElement = document.createElement("h6");
            poemElement.appendChild(lineElement);

            let charIndex = 0;
            function appendChar() {
              if (charIndex < line.length) {
                lineElement.innerHTML += line[charIndex];
                charIndex++;
                setTimeout(appendChar, 150); // tốc độ hiện chữ
              } else {
                lineIndex++;
                setTimeout(appendLine, 600); // delay giữa 2 câu thơ
              }
            }
            appendChar();
          }
        }

        appendLine();
      }, 1000);
    };