let mediaRecorder;
let audioChunks = [];

function startMockRecording() {
  navigator.mediaDevices
    .getUserMedia({ audio: true })
    .then((stream) => {
      mediaRecorder = new MediaRecorder(stream);
      mediaRecorder.start();
      console.log("Grabando...");

      audioChunks = [];
      mediaRecorder.ondataavailable = (e) => {
        audioChunks.push(e.data);
      };

      mediaRecorder.onstop = () => {
        const audioBlob = new Blob(audioChunks, { type: "audio/wav" });
        const url = URL.createObjectURL(audioBlob);

        const a = document.createElement("a");
        a.href = url;
        a.download = "mock_call.wav";
        a.click();

        console.log("Grabación lista");
      };
    })
    .catch((err) => console.error("No se puede acceder al micrófono:", err));
}

function stopMockRecording() {
  if (mediaRecorder) mediaRecorder.stop();
}
