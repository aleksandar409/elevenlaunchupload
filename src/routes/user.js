
const { Router } = require('express');

const verify = require('../utils/verify');
const {
    updateUserProfile, 
} = require('../engine/user');


const router = Router();


/** PUT Methods */
/**
 * @openapi
 * '/api/user/update_profile':
 *  put:
 *     tags:
 *     - User Controller
 *     summary: Modify a user's profile
 *     requestBody:
 *      required: true
 *      content:
 *        application/json:
 *           schema:
 *            type: object
 *            required:
 *              - userId
 *            properties:
 *              userId:
 *                type: string
 *                default: ''
 *              avataruri:
 *                type: string
 *                default: ''
 *              avatar:
 *                type: image
 *                default: ''
 *     responses:
 *      200:
 *        description: Modified
 *      400:
 *        description: Bad Request
 */
router.put('/update_profile', verify, updateUserProfile);

module.exports = router;
