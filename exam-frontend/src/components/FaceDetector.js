import React, { useRef, useEffect, useState } from 'react';
import * as tf from '@tensorflow/tfjs';
import * as blazeface from '@tensorflow-models/blazeface';

const FaceDetector = () => {
    const videoRef = useRef(null);
    const [status, setStatus] = useState("Initializing AI...");

    useEffect(() => {
        const setupCamera = async () => {
            // 1. Ask permission to use the Webcam
            const stream = await navigator.mediaDevices.getUserMedia({ video: true });
            videoRef.current.srcObject = stream;

            // 2. Load the Google BlazeFace Model
            const model = await blazeface.load();
            setStatus("AI Monitoring Active ✅");

            // 3. Run detection every 2 seconds
            setInterval(async () => {
                const predictions = await model.estimateFaces(videoRef.current, false);
                
                if (predictions.length === 0) {
                    console.warn("No face detected!");
                    setStatus("⚠️ WARNING: No face detected!");
                } else if (predictions.length > 1) {
                    setStatus("⚠️ WARNING: Multiple people detected!");
                } else {
                    setStatus("AI Monitoring Active ✅");
                }
            }, 2000);
        };

        setupCamera();
    }, []);

    return (
        <div style={{ position: 'fixed', bottom: '20px', right: '20px', textAlign: 'center', zIndex: 1000 }}>
            <video 
                ref={videoRef} 
                autoPlay 
                style={{ width: '150px', borderRadius: '10px', border: '3px solid #333' }} 
            />
            <p style={{ fontSize: '12px', fontWeight: 'bold', color: status.includes("WARNING") ? 'red' : 'green' }}>
                {status}
            </p>
        </div>
    );
};

export default FaceDetector;