document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('analyze-form');
    const fileInput = document.getElementById('vcfFile');
    const dropZone = document.getElementById('drop-zone');
    const fileNameDisplay = document.getElementById('file-name');
    const loader = document.getElementById('loader');
    const resultPanel = document.getElementById('result-panel');

    // Drag & Drop Logic
    if (dropZone) {
        dropZone.addEventListener('dragover', (e) => {
            e.preventDefault();
            dropZone.classList.add('dragover');
        });

        dropZone.addEventListener('dragleave', () => {
            dropZone.classList.remove('dragover');
        });

        dropZone.addEventListener('drop', (e) => {
            e.preventDefault();
            dropZone.classList.remove('dragover');

            if (e.dataTransfer.files.length) {
                fileInput.files = e.dataTransfer.files;
                updateFileName();
            }
        });

        dropZone.addEventListener('click', () => {
            fileInput.click();
        });

        fileInput.addEventListener('change', updateFileName);
    }

    function updateFileName() {
        if (fileInput.files.length > 0) {
            fileNameDisplay.textContent = `Selected: ${fileInput.files[0].name}`;
            fileNameDisplay.classList.remove('hidden');
        }
    }

    // Form Submission
    if (form) {
        form.addEventListener('submit', async (e) => {
            e.preventDefault();

            const drug = document.getElementById('drug').value;
            const file = fileInput.files[0];

            if (!drug || !file) {
                alert('Please select a drug and upload a VCF file.');
                return;
            }

            // Show Loader, Hide Form (optional) or just scroll
            loader.style.display = 'block';
            resultPanel.style.display = 'none';
            form.style.opacity = '0.5';
            form.style.pointerEvents = 'none';

            const formData = new FormData();
            formData.append('drug', drug);
            formData.append('vcfFile', file);

            try {
                // Determine API URL (local dev vs production)
                // Assuming relative path /api/analyze works if served from same origin
                // If specific port logic is needed: 'http://localhost:3000/api/analyze'
                const API_URL = 'http://localhost:3000/api/analyze';

                const response = await fetch(API_URL, {
                    method: 'POST',
                    body: formData
                });

                if (!response.ok) {
                    throw new Error('Analysis failed');
                }

                const data = await response.json();
                displayResults(data);

            } catch (error) {
                console.error('Error:', error);
                alert('An error occurred during analysis. Please ensure the backend is running.');
            } finally {
                loader.style.display = 'none';
                form.style.opacity = '1';
                form.style.pointerEvents = 'auto';
            }
        });
    }

    function displayResults(data) {
        resultPanel.style.display = 'block';

        // Populate fields
        document.getElementById('res-patient-id').textContent = data.patientId;
        document.getElementById('res-drug').textContent = data.drug;
        document.getElementById('res-gene').textContent = data.gene;
        document.getElementById('res-phenotype').textContent = data.phenotype;
        document.getElementById('res-alternative').textContent = data.alternativeDrug;
        document.getElementById('res-confidence').textContent = data.confidence + '%';
        document.getElementById('res-explanation').textContent = data.explanation;

        // Severity Styling
        const badge = document.getElementById('res-severity-badge');
        badge.textContent = data.severity + ' Risk';

        if (data.severity === 'High') {
            badge.style.color = 'var(--danger)';
            badge.style.borderColor = 'var(--danger)';
            badge.style.background = 'rgba(239, 68, 68, 0.1)';
        } else if (data.severity === 'Moderate') {
            badge.style.color = 'var(--warning)';
            badge.style.borderColor = 'var(--warning)';
            badge.style.background = 'rgba(245, 158, 11, 0.1)';
        } else {
            badge.style.color = 'var(--success)';
            badge.style.borderColor = 'var(--success)';
            badge.style.background = 'rgba(16, 185, 129, 0.1)';
        }

        // Scroll to results
        resultPanel.scrollIntoView({ behavior: 'smooth' });
    }
});

// Generate Report Flow
window.downloadReport = function () {
    const data = {
        patientId: document.getElementById('res-patient-id').textContent,
        drug: document.getElementById('res-drug').textContent,
        gene: document.getElementById('res-gene').textContent,
        phenotype: document.getElementById('res-phenotype').textContent,
        riskScore: '85', // Mock score from server if not in DOM, ideally passed in data
        severity: document.getElementById('res-severity-badge').textContent,
        explanation: document.getElementById('res-explanation').textContent,
        alternative: document.getElementById('res-alternative').textContent,
        confidence: document.getElementById('res-confidence').textContent,
        date: new Date().toLocaleDateString()
    };

    localStorage.setItem('pharmaGuardReport', JSON.stringify(data));
    window.open('report.html', '_blank');
};
