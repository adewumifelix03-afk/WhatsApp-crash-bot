// config.js
module.exports = {
    // Aggression Level: 'LOW', 'MEDIUM', 'HIGH', 'MAX'
    aggressionLevel: 'MAX', 
    
    // Max messages per burst before a tiny pause (to avoid being blocked immediately)
    burstSize: 500,
    
    // Delay between bursts in milliseconds
    burstDelay: 100,
    
    // Message types to cycle through
    messageTypes: [
        'text',
        'image', 
        'sticker',
        'document',
        'audio'
    ],
    
    // Random string length for spam messages
    randomStringLength: 20,
    
    // Enable UI freezing attacks (scrolling/clicking rapidly)
    freezeUI: true,
    
    // Enable notification flooding
    floodNotifications: true,
    
    // Target profile picture change loop
    changeProfilePicSpeed: 50 // ms
};
