import express from 'express';

import { registerNewDevice } from '../controllers/device.controller.js';

const router= express.Router();

router.post("/register", registerNewDevice);

export default router;