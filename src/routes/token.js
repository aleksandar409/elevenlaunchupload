
const { Router } = require('express');

const verify = require('../utils/verify');
const { requestCreateUtilityToken,
    reply,
    replyMention
} = require('../engine/token');

const router = Router();

/** PUT Methods */
/**
 * @openapi
 * '/api/token/request_create_utility_token':
 *  put:
 *     tags:
 *     - Token Controller
 *     summary: Utility token request
 *     requestBody:
 *      required: true
 *      content:
 *        application/json:
 *           schema:
 *            type: object
 *            required:
 *              - userId
 *              - mintAddr
 *            properties:
 *     responses:
 *      200:
 *        description: Modified
 *      400:
 *        description: Bad Request
 */
router.put('/request_create_utility_token', verify, requestCreateUtilityToken);

/** PUT Methods */
/**
 * @openapi
 * '/api/token/reply':
 *  put:
 *     tags:
 *     - Token Controller
 *     summary: upload reply
 *     requestBody:
 *      required: true
 *      content:
 *        application/json:
 *           schema:
 *            type: object
 *            required:
 *              - imguri
 *            properties:
 *     responses:
 *      200:
 *        description: Modified
 *      400:
 *        description: Bad Request
 */
router.put('/reply', verify, reply);

/** PUT Methods */
/**
 * @openapi
 * '/api/token/reply_mention':
 *  put:
 *     tags:
 *     - Token Controller
 *     summary: Upload reply mention
 *     requestBody:
 *      required: true
 *      content:
 *        application/json:
 *           schema:
 *            type: object
 *            required:
 *              - imguri
 *            properties:
 *     responses:
 *      200:
 *        description: Modified
 *      400:
 *        description: Bad Request
 */
router.put('/reply_mention', verify, replyMention);

module.exports = router;
