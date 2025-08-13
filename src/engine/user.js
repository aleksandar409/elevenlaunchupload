
const fs = require('fs').promises;
const path = require('path');

const { generateSHA } = require('../utils/basic');

const updateUserProfile = async (req, resp) => {
    const query = req.body;
    // console.log('updateUserProfile - query:', query);

    if (!req.files) {
        throw new Error('Not uploaded avatar');
    }

    try {
        let avatar = req.files.avatar;
        if (query.oldavatar !== '')
            await fs.unlink(path.resolve('uploads/avatars') + '/' + query.oldavatar);

        await avatar.mv('./uploads/avatars/' + query.avataruri);

        return resp.status(200).json({});
    } catch (err) {
        console.error('updateUserProfile error:', err);
        return resp.status(400).json({ error: err.message });
    }
};


module.exports = {
    updateUserProfile, 
};
