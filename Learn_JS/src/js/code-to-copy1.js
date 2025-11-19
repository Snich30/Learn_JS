function copyCodeToClipboard() {
    var codeToCopy = document.getElementById("code-to-copy").innerText;

    var tempTextArea = document.createElement("textarea");
    tempTextArea.value = codeToCopy;
    document.body.appendChild(tempTextArea);

    tempTextArea.select();
    tempTextArea.setSelectionRange(0, 99999);

    document.execCommand("copy");
    document.body.removeChild(tempTextArea);

    
  }