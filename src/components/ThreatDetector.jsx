import React, { useState, useEffect, useRef } from "react";

const getThreatColor = (type) => ({
  submarine: "#ef4444",
  mine: "#f97316",
  drone: "#eab308",
  diver: "#22c55e",
  person: "#3b82f6",
  unknown: "#8b5cf6",
}[type] || "#000");

const getThreatIcon = (type) => ({
  submarine: "🚢",
  mine: "💣",
  drone: "🚁",
  diver: "🤿",
  person: "🧍",
  unknown: "❓",
}[type] || "❓");

const ThreatDetector = ({ imageUrl, onThreatsDetected }) => {
  const [threats, setThreats] = useState([]);
  const canvasRef = useRef(null);

  useEffect(() => {
    if (imageUrl) performThreatDetection();
  }, [imageUrl]);

  const performThreatDetection = async () => {
    // Hardcoded demo threats for static images
    const demoThreats = [
      { type: "drone", confidence: 0.9, bbox: { x: 0.2, y: 0.1, width: 0.15, height: 0.1 } },
      { type: "person", confidence: 0.85, bbox: { x: 0.5, y: 0.6, width: 0.08, height: 0.18 } },
      { type: "submarine", confidence: 0.8, bbox: { x: 0.1, y: 0.7, width: 0.3, height: 0.15 } },
    ];

    setThreats(demoThreats);

    // Send threat info back to Home component
    onThreatsDetected(
      demoThreats.map((t) => ({
        name: t.type,
        severity: t.confidence > 0.8 ? "High" : t.confidence > 0.65 ? "Medium" : "Low",
      }))
    );

    drawBoundingBoxes(demoThreats);
  };

  const drawBoundingBoxes = (detected) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const img = new Image();
    img.onload = () => {
      canvas.width = img.width;
      canvas.height = img.height;
      ctx.drawImage(img, 0, 0);

      detected.forEach((threat) => {
        const { x, y, width, height } = threat.bbox;
        const boxX = x * canvas.width;
        const boxY = y * canvas.height;
        const boxWidth = width * canvas.width;
        const boxHeight = height * canvas.height;

        // Draw bounding box
        ctx.strokeStyle = getThreatColor(threat.type);
        ctx.lineWidth = 3;
        ctx.strokeRect(boxX, boxY, boxWidth, boxHeight);

        // Draw label above the box
        ctx.fillStyle = getThreatColor(threat.type);
        ctx.font = "18px Arial";
        ctx.fillText(`${getThreatIcon(threat.type)} ${threat.type}`, boxX, boxY - 5);
      });
    };
    img.src = imageUrl;
  };

  return (
    <canvas
      ref={canvasRef}
      style={{ maxWidth: "100%", border: "1px solid black", height: "300px" }}
    />
  );
};

export default ThreatDetector;


