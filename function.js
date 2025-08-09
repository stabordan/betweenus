
  function checkPasscode() {
    const input = document.getElementById("passcode").value;
    if (input === "021025") {
      document.getElementById("passcode-screen").style.display = "none";
      document.getElementById("zine-content").style.display = "block";
      launchHearts();
      startChatAnimation();
    } else {
      alert("Wrong passcode! Try again.");
    }
  }

  function launchHearts() {
    const container = document.getElementById('hearts-container');
    for (let i = 0; i < 25; i++) {
      const heart = document.createElement('div');
      heart.className = 'heart';
      heart.style.left = Math.random() * 100 + 'vw';
      heart.style.animationDelay = (Math.random() * 5) + 's';
      container.appendChild(heart);
    }
  }

  function startChatAnimation() {
    const messages = document.querySelectorAll('.chat .message');

    // hide everything first
    messages.forEach(msg => {
      msg.style.display = 'none';
      const ts = msg.querySelector('.timestamp');
      if (ts) ts.style.display = 'none';
    });

    let index = 0;
    const typeSpeed = 30;      // ms per character
    const minTyping = 700;     // minimum typing indicator time
    const afterDelay = 700;    // wait before showing next message

    function showNextMessage() {
      if (index >= messages.length) return;
      const msg = messages[index];
      // second child is the container that holds .bubble and .timestamp
      const container = msg.children[1];
      const bubble = container.querySelector('.bubble');
      const timestamp = container.querySelector('.timestamp');

      // store original HTML/text
      const origHTML = bubble.innerHTML;
      const plainText = bubble.textContent.trim();
      const hasChildren = bubble.children.length > 0; // images/audio -> true

      // prepare visuals
      msg.style.display = 'flex';
      bubble.style.visibility = 'hidden';
      if (timestamp) timestamp.style.display = 'none';

      // create typing indicator bubble (3 animated dots)
      const typing = document.createElement('div');
      typing.className = 'bubble typing';
      typing.innerHTML = '<span class="dot"></span><span class="dot"></span><span class="dot"></span>';
      container.insertBefore(typing, bubble);

      // calculate typing duration
      const typingDuration = hasChildren ? minTyping : Math.max(minTyping, plainText.length * typeSpeed);

      setTimeout(() => {
        // remove typing indicator
        typing.remove();

        if (!hasChildren) {
          // type plain text character-by-character (no HTML)
          bubble.style.visibility = 'visible';
          bubble.textContent = ''; // clear for typing
          let i = 0;
          function typeChar() {
            if (i < plainText.length) {
              bubble.textContent += plainText.charAt(i);
              i++;
              setTimeout(typeChar, typeSpeed);
            } else {
              if (timestamp) timestamp.style.display = '';
              index++;
              setTimeout(showNextMessage, afterDelay);
            }
          }
          typeChar();
        } else {
          // has child elements (img/audio/etc.) — reveal whole bubble at once
          bubble.style.visibility = 'visible';
          bubble.innerHTML = origHTML; // restore the original markup
          if (timestamp) timestamp.style.display = '';
          index++;
          setTimeout(showNextMessage, afterDelay);
        }
      }, typingDuration);
    }

    showNextMessage();
  }
