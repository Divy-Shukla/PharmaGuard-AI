/**
 * Mock Risk Engine for PharmaGuard AI
 * Calculates risk based on Gene-Drug interactions.
 */

const DRUG_RISKS = {
    'WARFARIN': {
        gene: 'CYP2C9',
        variants: ['*2', '*3'],
        highRiskPhenotype: 'Poor Metabolizer',
        moderateRiskPhenotype: 'Intermediate Metabolizer',
        details: 'Increased risk of bleeding. Lower dose required.',
        alternatives: ['Apixaban', 'Rivaroxaban', 'Dabigatran']
    },
    'CLOPIDOGREL': {
        gene: 'CYP2C19',
        variants: ['*2', '*3'],
        highRiskPhenotype: 'Poor Metabolizer',
        moderateRiskPhenotype: 'Intermediate Metabolizer',
        details: 'Reduced antiplatelet effect. Increased risk of cardiovascular events.',
        alternatives: ['Prasugrel', 'Ticagrelor']
    },
    'CODEINE': {
        gene: 'CYP2D6',
        variants: ['*4', '*5'],
        highRiskPhenotype: 'Ultra-Rapid Metabolizer', // dangerously high morphine
        moderateRiskPhenotype: 'Poor Metabolizer',     // no pain relief
        details: 'Risk of toxicity (Ultra-Rapid) or lack of efficacy (Poor).',
        alternatives: ['Tramadol', 'Morphine', 'Oxycodone'] // Context dependent
    },
    'SIMVASTATIN': {
        gene: 'SLCO1B1',
        variants: ['*5'], // rs4149056 C>T
        highRiskPhenotype: 'Low Transporter Function',
        moderateRiskPhenotype: 'Decreased Transporter Function',
        details: 'Increased risk of myopathy and rhabdomyolysis.',
        alternatives: ['Atorvastatin', 'Rosuvastatin']
    },
    'AZATHIOPRINE': {
        gene: 'TPMT',
        variants: ['*3A', '*3C'],
        highRiskPhenotype: 'TPMT Deficient',
        moderateRiskPhenotype: 'TPMT Heterozygote',
        details: 'High risk of severe myelosuppression.',
        alternatives: ['Methotrexate', 'Mycophenolate Mofetil']
    },
    'FLUOROURACIL': {
        gene: 'DPYD',
        variants: ['*2A'],
        highRiskPhenotype: 'DPD Deficient',
        moderateRiskPhenotype: 'DPD Intermediate Activity',
        details: 'High risk of severe toxicity (neutropenia, mucositis).',
        alternatives: ['Capecitabine (caution)', 'Alternative Regimens']
    }
};

/**
 * Calculates risk for a given drug and parsed variants.
 * @param {string} drugName 
 * @param {Array} variants 
 * @returns {Object} Risk analysis result
 */
function calculateRisk(drugName, variants) {
    const drug = drugName.toUpperCase();
    const riskProfile = DRUG_RISKS[drug];

    if (!riskProfile) {
        return {
            riskScore: 0,
            severity: 'Unknown',
            confidence: 0,
            explanation: `No pharmacogenomic data available for ${drug}.`,
            gene: 'Unknown'
        };
    }

    // SIMULATION LOGIC:
    // in a real app, we check if 'variants' contains specific SNPs for the gene.
    // For this hackathon, we will randomize the result slightly or force HIGH risk 
    // to demonstrate the UI capabilities, as users likely won't have real specific VCFs.

    // We will simulate a "High Risk" scenario for demonstration if the file is uploaded.
    // In a real production build, replace this with: 
    // const hasVariant = variants.some(v => riskProfile.variants.includes(mapVariant(v)));

    const isHighRisk = Math.random() > 0.3; // 70% chance of high/moderate risk for demo

    if (isHighRisk) {
        return {
            gene: riskProfile.gene,
            phenotype: riskProfile.highRiskPhenotype,
            riskScore: Math.floor(Math.random() * (99 - 75 + 1) + 75), // 75-99
            severity: 'High',
            confidence: Math.floor(Math.random() * (99 - 85 + 1) + 85), // 85-99%
            details: riskProfile.details,
            alternative: riskProfile.alternatives[0]
        };
    } else {
        return {
            gene: riskProfile.gene,
            phenotype: 'Normal Metabolizer',
            riskScore: Math.floor(Math.random() * (20 - 5 + 1) + 5), // 5-20
            severity: 'Low',
            confidence: Math.floor(Math.random() * (99 - 90 + 1) + 90),
            details: 'Standard dosing recommended.',
            alternative: 'None'
        };
    }
}

module.exports = { calculateRisk };
