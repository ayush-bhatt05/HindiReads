const Subscriber = require('./subscriber.model');

const createSubscriber = async (req, res) => {
    try {
        const { name, email } = req.body;
        
        if (!name || !email) {
            return res.status(400).json({ message: 'Name and email are required' });
        }
        
        // Check if email already exists
        const existingSubscriber = await Subscriber.findOne({ email });
        if (existingSubscriber) {
            return res.status(400).json({ message: 'This email is already subscribed' });
        }
        
        const newSubscriber = new Subscriber({ name, email });
        await newSubscriber.save();
        
        res.status(200).json({ message: 'Subscribed successfully!' });
    } catch (error) {
        console.error('Error creating subscriber:', error);
        res.status(500).json({ message: 'Failed to subscribe' });
    }
};

const getAllSubscribers = async (req, res) => {
    try {
        const subscribers = await Subscriber.find().sort({ createdAt: -1 });
        res.status(200).json(subscribers);
    } catch (error) {
        console.error('Error fetching subscribers:', error);
        res.status(500).json({ message: 'Failed to fetch subscribers' });
    }
};

module.exports = {
    createSubscriber,
    getAllSubscribers
};
