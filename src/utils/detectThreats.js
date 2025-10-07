export const detectThreats = async (imageUrl) => {
    return new Promise((resolve) => {
        setTimeout(() => {
            const threatTypes = ['submarine', 'mine', 'drone', 'diver', 'unknown'];
            const numThreats = Math.floor(Math.random() * 3) + 1;
            const threats = [];

            for (let i = 0; i < numThreats; i++) {
                const type = threatTypes[Math.floor(Math.random() * threatTypes.length)];
                const confidence = 0.6 + Math.random() * 0.35;

                threats.push({
                    type,
                    confidence,
                    bbox: {
                        x: Math.random() * 0.6,
                        y: Math.random() * 0.6,
                        width: 0.1 + Math.random() * 0.2,
                        height: 0.1 + Math.random() * 0.2
                    }
                });
            }

            resolve(threats);
        }, 1500);
    });
};

export const getThreatColor = (type) => {
    const colors = {
        submarine: '#ef4444',
        mine: '#f97316',
        drone: '#eab308',
        diver: '#22c55e',
        unknown: '#8b5cf6'
    };
    return colors[type];
};

export const getThreatIcon = (type) => {
    const icons = {
        submarine: '🚢',
        mine: '💣',
        drone: '🚁',
        diver: '🤿',
        unknown: '❓'
    };
    return icons[type];
};
