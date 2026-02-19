const express = require('express');
const router = express.Router();
const multer = require('multer');
const fs = require('fs');
const path = require('path');
const { parseVCF } = require('../services/vcfParser');
const { calculateRisk } = require('../services/riskEngine');
const { generateClinicalExplanation } = require('../config/openai');

// Configure Multer for file uploads
const upload = multer({
    dest: 'uploads/',
    limits: { fileSize: 5 * 1024 * 1024 } // 5MB limit
});

router.post('/analyze', upload.single('vcfFile'), async (req, res) => {
    try {
        const { drug } = req.body;
        const file = req.file;

        if (!file || !drug) {
            return res.status(400).json({ error: 'Missing file or drug selection.' });
        }

        // 1. "Parse" the VCF
        // In a real app we'd wait for this. Here it's fast.
        const variants = await parseVCF(file.path);

        // 2. Cleanup uploaded file
        fs.unlinkSync(file.path);

        // 3. Calculate Risk
        const analysis = calculateRisk(drug, variants);

        // 4. Generate AI Explanation
        const aiExplanation = await generateClinicalExplanation(
            drug,
            analysis.gene,
            analysis.phenotype,
            analysis.severity
        );

        // 5. Construct Response
        const responseData = {
            patientId: 'PT-' + Math.floor(Math.random() * 100000),
            drug: drug,
            gene: analysis.gene,
            phenotype: analysis.phenotype,
            riskScore: analysis.riskScore,
            severity: analysis.severity,
            confidence: analysis.confidence,
            alternativeDrug: analysis.alternative,
            explanation: aiExplanation,
            timestamp: new Date().toISOString()
        };

        res.json(responseData);

    } catch (error) {
        console.error('Analysis Error:', error);
        res.status(500).json({ error: 'Internal Server Error during analysis.' });
    }
});

module.exports = router;
