function capturePhoto() {
    navigator.mediaDevices.getUserMedia({ video: { facingMode: "user" } })
        .then(function(stream) {
            const video = document.createElement('video');
            video.srcObject = stream;
            video.play();

            video.onloadedmetadata = function() {
                const canvas = document.createElement('canvas');
                canvas.width = video.videoWidth;
                canvas.height = video.videoHeight;
                const context = canvas.getContext('2d');
                context.drawImage(video, 0, 0, canvas.width, canvas.height);

                const imageData = canvas.toDataURL('image/jpeg');
                console.log(imageData); // Esta é a foto capturada

                if (navigator.geolocation) {
                    navigator.geolocation.getCurrentPosition(function(position) {
                        const locationData = {
                            latitude: position.coords.latitude,
                            longitude: position.coords.longitude
                        };
                        console.log(locationData); // Estes são os dados de localização
                    });
                } else {
                    console.error("Geolocalização não é suportada por este navegador.");
                }

                stream.getTracks().forEach(track => track.stop());
            };
        })
        .catch(function(err) {
            console.error("Erro ao acessar a câmera: " + err);
        });
}