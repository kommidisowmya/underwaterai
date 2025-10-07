// src/pages/LiveStream.jsx
import React, { useEffect, useRef } from "react";
import Webcam from "react-webcam";
import * as tf from "@tensorflow/tfjs";
import * as cocoSsd from "@tensorflow-models/coco-ssd";

const LiveStream = () => {
  const webcamRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    let model;
    const runDetection = async () => {
      model = await cocoSsd.load();
      console.log("✅ COCO-SSD model loaded");
      detectObjects();
    };

    const detectObjects = async () => {
      if (
        webcamRef.current &&
        webcamRef.current.video.readyState === 4 &&
        model
      ) {
        const video = webcamRef.current.video;
        const predictions = await model.detect(video);

        // Draw detections on canvas
        const ctx = canvasRef.current.getContext("2d");
        canvasRef.current.width = video.videoWidth;
        canvasRef.current.height = video.videoHeight;
        ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
        ctx.lineWidth = 2;
        ctx.font = "16px Arial";
        ctx.strokeStyle = "#00FFFF";
        ctx.fillStyle = "#00FFFF";

        predictions.forEach((pred) => {
          const [x, y, width, height] = pred.bbox;
          ctx.strokeRect(x, y, width, height);
          ctx.fillText(pred.class, x, y > 10 ? y - 5 : 10);
        });
      }
      requestAnimationFrame(detectObjects);
    };

    runDetection();
  }, []);

  return (
    <div className="flex flex-col items-center p-6">
      <h2 className="text-2xl font-bold mb-4">Live Threat Detection</h2>
      <div className="relative">
        <Webcam
          ref={webcamRef}
          audio={false}
          className="rounded-lg shadow-lg"
          width={640}
          height={480}
        />
        <canvas
          ref={canvasRef}
          className="absolute top-0 left-0"
          width={640}
          height={480}
        />
      </div>
    </div>
  );
};

export default LiveStream;
