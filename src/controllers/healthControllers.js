export const getHealth = (req, res) => {
    const healthData = {
        Success : true,
        Message : 'API is healthy',
        data : {
            Status : 'UP',
            Environment : process.env.NODE_ENV || 'development',
            Uptime : process.uptime(),
            Timestamp : new Date().toISOString(),
        }
    };
    return res.status(200).json(healthData);
};