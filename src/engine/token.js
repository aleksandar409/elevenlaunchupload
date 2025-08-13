const { config } = require('../config');
const { generateSHA } = require('../utils/basic');

const requestCreateUtilityToken = async (req, resp) => {
    const query = req.body;
    // console.log('requestUtilityToken - query:', query);

    try {
        let logo = req.files.logo;
        if (logo) {
            await logo.mv('./uploads/logos/' + query.logoname);
        }

        let passport = req.files.passport;
        if (passport) {
            await passport.mv('./uploads/passports/' + query.passportname);
        }

        let nidfront = req.files.nidfront;
        if (nidfront) {
            await nidfront.mv('./uploads/nidfronts/' + query.nidfrontname);
        }
        
        let nidback = req.files.nidback;
        if (nidback) {
            await nidback.mv('./uploads/nidbacks/' + query.nidbackname);
        }

        let driver = req.files.driver;
        if (driver) {
            await driver.mv('./uploads/drivers/' + query.drivername);
        }

        return resp.status(200).json({});
    } catch (err) {
        console.error('requestUtilityToken error:', err.message);
        return resp.status(400).json({ error: err.message });
    }
};

const reply = async (req, resp) => {
    const query = req.body;
    // console.log('reply - query: req', req);
    // console.log('reply - query:', query);
    // console.log('reply - query: file', req.files);

    try {
        let image = req.files.image;
        if (image) {
            await image.mv('./uploads/images/' + query.imguri);
        }

        return resp.status(200).json({});
    } catch (err) {
        console.error('reply error:', err.message);
        return resp.status(400).json({ error: err.message });
    }
};

const replyMention = async (req, resp) => {
    const query = req.body;
    // console.log('replyMention - query:', query);

    try {
        let image = req.files.image;
        if (image) {
            await image.mv('./uploads/images/' + query.imguri);
        }

        return resp.status(200).json({});
    } catch (err) {
        console.error('replyMention error:', err.message);
        return resp.status(400).json({ error: err.message });
    }
};

module.exports = { 
    requestCreateUtilityToken,
    reply,
    replyMention
};
