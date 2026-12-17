
const express = require('express');
const si = require('systeminformation');
const os = require('os');

const app = express();

const PORT = 5001;
const HOST = '127.0.0.1';

app.use(express.json());

// Health Check API
app.get('/api/health', (req, res) => {
    res.json({
        status: 'OK',
        service: 'DevOps Monitoring API',
        timestamp: new Date().toISOString()
    });
});

// Server Metrics API
app.get('/api/metrics', async (req, res) => {
    try {
        const [cpu, memory, disk, uptime] = await Promise.all([
            si.currentLoad(),
            si.mem(),
            si.fsSize(),
            si.time()
        ]);

        const rootDisk = disk.find(item => item.mount === '/') || disk[0];

        res.json({
            hostname: os.hostname(),

            cpu: Number(cpu.currentLoad.toFixed(2)),

            memory: Number(
                ((memory.active / memory.total) * 100).toFixed(2)
            ),

            disk: rootDisk
                ? Number(rootDisk.use.toFixed(2))
                : 0,

            uptime: formatUptime(uptime.uptime),

            timestamp: new Date().toISOString()
        });

    } catch (error) {
        console.error('Metrics Error:', error.message);

        res.status(500).json({
            status: 'ERROR',
            message: 'Unable to collect server metrics'
        });
    }
});

function formatUptime(seconds) {
    const days = Math.floor(seconds / 86400);
    const hours = Math.floor((seconds % 86400) / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);

    return `${days}d ${hours}h ${minutes}m`;
}

app.listen(PORT, HOST, () => {
    console.log(`Monitoring API running on http://${HOST}:${PORT}`);
});
  
