import React from 'react';

const QualityMetrics = ({ metrics, processingTime }) => {
    const getMetricColor = (value, type) => {
        if (type === 'psnr') return value >= 30 ? 'badge-green' : value >= 25 ? 'badge-yellow' : 'badge-red';
        if (type === 'ssim') return value >= 0.9 ? 'badge-green' : value >= 0.8 ? 'badge-yellow' : 'badge-red';
        if (type === 'uiqm') return value >= 3.5 ? 'badge-green' : value >= 3.0 ? 'badge-yellow' : 'badge-red';
        return 'badge-blue';
    };

    return (
        <div className="card">
            <div className="p-4 border-b">
                <h3 className="font-semibold flex items-center gap-2">
                    📊 Image Quality Metrics
                </h3>
            </div>
            <div className="p-4 space-y-4">
                {['psnr','ssim','uiqm'].map((metric) => (
                    <div key={metric}>
                        <div className="flex justify-between items-center mb-2">
                            <span className="text-sm font-medium">{metric.toUpperCase()}</span>
                            <span className={`badge ${getMetricColor(metrics[metric], metric)}`}>
                                {metric.toUpperCase()}: {metrics[metric].toFixed(2)}
                            </span>
                        </div>
                        <div className="progress-bar">
                            <div 
                                className="progress-fill" 
                                style={{ width: `${Math.min(100, (metrics[metric] / (metric==='psnr'?40: metric==='ssim'?1:5)) * 100)}%` }}
                            ></div>
                        </div>
                    </div>
                ))}
                <div className="pt-4 border-t">
                    <div className="flex justify-between items-center">
                        <span className="text-sm font-medium">⚡ Processing Time</span>
                        <span className="text-sm">{processingTime}ms</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default QualityMetrics;
