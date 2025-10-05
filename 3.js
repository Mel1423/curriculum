document.addEventListener('DOMContentLoaded', () => {
    
    // ==============================================
    // 1. Lógica de Interacción (Editar CV)
    // ==============================================

    // Mapeo de IDs: [ID del campo de entrada] -> [ID del elemento de previsualización]
    const directMapping = {
        'input-name': 'cv-name',
        'input-title': 'cv-title',
        'input-photo': 'cv-photo',
        'input-about': 'cv-about',
        'input-phone': 'cv-phone',
        'input-email': 'cv-email-display', // ID diferente para evitar conflicto con input-email
        'input-address': 'cv-address',
        'input-location': 'cv-location'
    };

    const form = document.getElementById('cv-form');

    // Función genérica para actualizar elementos simples
    function updateDirectMapping(event) {
        const inputId = event.target.id;
        const previewId = directMapping[inputId];

        if (previewId) {
            const previewElement = document.getElementById(previewId);
            if (previewElement) {
                if (inputId === 'input-photo') {
                    // Si es la foto, actualiza el atributo src
                    previewElement.src = event.target.value;
                } else {
                    previewElement.textContent = event.target.value;
                }
            }
        }
    }

    // Escucha eventos de entrada para los campos de mapeo directo
    for (const inputId in directMapping) {
        const inputElement = document.getElementById(inputId);
        if (inputElement) {
            inputElement.addEventListener('input', updateDirectMapping);
        }
    }

    // ==============================================
    // 2. Lógica para Experiencia Laboral Dinámica
    // ==============================================

    const experienceFieldsContainer = document.getElementById('experience-fields');
    const addExperienceBtn = document.getElementById('add-experience-btn');
    const cvExperienceList = document.getElementById('cv-experience-list');

    // Función para crear un nuevo campo de experiencia en el formulario
    function createExperienceInputField() {
        const div = document.createElement('div');
        div.classList.add('experience-entry');
        div.innerHTML = `
            <label>Cargo:</label>
            <input type="text" class="input-experience-position" placeholder="Ej: Asistente de Gerencia">
            <label>Empresa / Período:</label>
            <input type="text" class="input-experience-company-period" placeholder="Ej: Empresa Increíble, Ago 2019 - Presente">
            <label>Responsabilidades (separadas por punto y coma):</label>
            <textarea class="input-experience-responsibilities" rows="3" placeholder="Ej: Gestión de proyectos; Comunicación con clientes; Análisis de datos"></textarea>
            <button type="button" class="remove-field-btn">Eliminar</button>
        `;
        experienceFieldsContainer.appendChild(div);
        div.querySelector('.remove-field-btn').addEventListener('click', () => {
            div.remove();
            updateExperienceCV(); // Vuelve a renderizar la lista de experiencia
        });
        div.querySelectorAll('input, textarea').forEach(input => input.addEventListener('input', updateExperienceCV));
    }

    // Función para actualizar la sección de Experiencia en el CV de previsualización
    function updateExperienceCV() {
        cvExperienceList.innerHTML = ''; // Limpia la lista actual
        const experienceEntries = experienceFieldsContainer.querySelectorAll('.experience-entry');

        experienceEntries.forEach(entry => {
            const position = entry.querySelector('.input-experience-position').value;
            const companyPeriod = entry.querySelector('.input-experience-company-period').value;
            const responsibilitiesText = entry.querySelector('.input-experience-responsibilities').value;

            if (position || companyPeriod || responsibilitiesText) {
                const item = document.createElement('div');
                item.classList.add('experience-item');

                const ul = document.createElement('ul');
                responsibilitiesText.split(';').map(res => res.trim()).filter(res => res).forEach(res => {
                    const li = document.createElement('li');
                    li.textContent = res;
                    ul.appendChild(li);
                });

                item.innerHTML = `
                    <h4>${position || 'Cargo'}</h4>
                    <p class="company-period">${companyPeriod || 'Empresa, Período'}</p>
                `;
                if (ul.children.length > 0) {
                    item.appendChild(ul);
                }
                cvExperienceList.appendChild(item);
            }
        });
    }

    addExperienceBtn.addEventListener('click', () => {
        createExperienceInputField();
        updateExperienceCV(); // Asegura que la nueva entrada se previsualice vacía
    });

    // ==============================================
    // 3. Lógica para Educación Dinámica
    // ==============================================

    const educationFieldsContainer = document.getElementById('education-fields');
    const addEducationBtn = document.getElementById('add-education-btn');
    const cvEducationList = document.getElementById('cv-education-list');

    // Función para crear un nuevo campo de educación en el formulario
    function createEducationInputField() {
        const div = document.createElement('div');
        div.classList.add('education-entry');
        div.innerHTML = `
            <label>Título:</label>
            <input type="text" class="input-education-degree" placeholder="Ej: Lic. en Administración">
            <label>Institución / Año:</label>
            <input type="text" class="input-education-uni-year" placeholder="Ej: Universidad, 2018">
            <label>Descripción:</label>
            <input type="text" class="input-education-desc" placeholder="Ej: Graduado con honores académicos">
            <button type="button" class="remove-field-btn">Eliminar</button>
        `;
        educationFieldsContainer.appendChild(div);
        div.querySelector('.remove-field-btn').addEventListener('click', () => {
            div.remove();
            updateEducationCV(); // Vuelve a renderizar la lista de educación
        });
        div.querySelectorAll('input').forEach(input => input.addEventListener('input', updateEducationCV));
    }

    // Función para actualizar la sección de Educación en el CV de previsualización
    function updateEducationCV() {
        cvEducationList.innerHTML = ''; // Limpia la lista actual
        const educationEntries = educationFieldsContainer.querySelectorAll('.education-entry');

        educationEntries.forEach(entry => {
            const degree = entry.querySelector('.input-education-degree').value;
            const uniYear = entry.querySelector('.input-education-uni-year').value;
            const description = entry.querySelector('.input-education-desc').value;

            if (degree || uniYear || description) {
                const item = document.createElement('div');
                item.classList.add('education-item');
                item.innerHTML = `
                    <h4>${degree || 'Título'}</h4>
                    <p class="institution">${uniYear || 'Institución, Año'}</p>
                    <p class="description">${description || ''}</p>
                `;
                cvEducationList.appendChild(item);
            }
        });
    }

    addEducationBtn.addEventListener('click', () => {
        createEducationInputField();
        updateEducationCV();
    });

    // ==============================================
    // 4. Inicialización y Valores por Defecto
    // ==============================================

    // Valores iniciales para los campos directos (similar a la imagen)
    document.getElementById('input-name').value = "Juliana Tomassi";
    document.getElementById('input-title').value = "LIC. EN ADMINISTRACIÓN";
    document.getElementById('input-photo').value = "https://i.imgur.com/your-image-here.jpg"; // ¡CAMBIA ESTO POR TU FOTO!
    document.getElementById('input-about').value = "Soy una persona proactiva, organizada y responsable, con buenas relaciones interpersonales. Siempre tengo la mejor disposición para la realización de mi trabajo. Busco un puesto de desafiante para aportar mi experiencia.";
    document.getElementById('input-phone').value = "1234 5678";
    document.getElementById('input-email').value = "hola@sitioincreible.com";
    document.getElementById('input-address').value = "Calle Cualquiera 123";
    document.getElementById('input-location').value = "Cualquier Lugar";

    // Simular una entrada para que el CV se vea lleno al inicio
    for (const inputId in directMapping) {
        const inputElement = document.getElementById(inputId);
        if (inputElement) {
            inputElement.dispatchEvent(new Event('input'));
        }
    }

    // Inicializar campos de Experiencia (los del HTML)
    const initialExperienceEntries = experienceFieldsContainer.querySelectorAll('.experience-entry');
    if (initialExperienceEntries.length > 0) {
        initialExperienceEntries[0].querySelector('.input-experience-position').value = "Asistente de Gerencia";
        initialExperienceEntries[0].querySelector('.input-experience-company-period').value = "Empresa Increíble, Ago 2019 - Presente";
        initialExperienceEntries[0].querySelector('.input-experience-responsibilities').value = "Asistencia administrativa integral a Gerencia; Seguimiento de Agenda; Revisión de idoneidad de documentos y control de archivo; Creación de Presentaciones mensuales.";
        
        // Agregar más entradas de experiencia para que coincidan con la imagen
        addExperienceBtn.click(); // Agrega un segundo campo
        experienceFieldsContainer.querySelectorAll('.experience-entry')[1].querySelector('.input-experience-position').value = "Asistente Administrativo";
        experienceFieldsContainer.querySelectorAll('.experience-entry')[1].querySelector('.input-experience-company-period').value = "Empresa Increíble, Ene 2017 - Jul 2018";
        experienceFieldsContainer.querySelectorAll('.experience-entry')[1].querySelector('.input-experience-responsibilities').value = "Recepción de Clientes; Manejo de Conmutador; Asistencia a mesa de entradas; Organización de libro de entrada y salida; Mantenimiento de archivo; Preparación de informes semanales.";

        addExperienceBtn.click(); // Agrega un tercer campo
        experienceFieldsContainer.querySelectorAll('.experience-entry')[2].querySelector('.input-experience-position').value = "Pasante Administrativo";
        experienceFieldsContainer.querySelectorAll('.experience-entry')[2].querySelector('.input-experience-company-period').value = "Empresa Increíble, Ene 2015 - Jul 2016";
        experienceFieldsContainer.querySelectorAll('.experience-entry')[2].querySelector('.input-experience-responsibilities').value = "Recepción de Clientes; Manejo de Conmutador; Asistencia a mesa de entradas; Organización de libro de entrada y salida; Mantenimiento de archivo; Preparación de informes semanales.";
    }

    // Inicializar campos de Educación (los del HTML)
    const initialEducationEntries = educationFieldsContainer.querySelectorAll('.education-entry');
    if (initialEducationEntries.length > 0) {
        initialEducationEntries[0].querySelector('.input-education-degree').value = "Lic. en Administración";
        initialEducationEntries[0].querySelector('.input-education-uni-year').value = "Universidad Fauget, 2018";
        initialEducationEntries[0].querySelector('.input-education-desc').value = "Graduado con honores académicos";
        
        // Agrega un segundo campo para que coincida con la imagen
        addEducationBtn.click(); // Agrega un segundo campo
        educationFieldsContainer.querySelectorAll('.education-entry')[1].querySelector('.input-education-degree').value = "Bachiller en Informática";
        educationFieldsContainer.querySelectorAll('.education-entry')[1].querySelector('.input-education-uni-year').value = "Colegio Secundario Borcelle, 2012";
        educationFieldsContainer.querySelectorAll('.education-entry')[1].querySelector('.input-education-desc').value = "Graduado con honores académicos";
    }

    // Asegurarse de que el CV se renderice completamente al inicio con los valores precargados
    updateExperienceCV();
    updateEducationCV();


    // ==============================================
    // 5. Lógica de Descarga (PDF)
    // ==============================================

    const downloadButton = document.getElementById('download-pdf-btn');
    const cvContent = document.getElementById('cv-content');

    downloadButton.addEventListener('click', () => {
        const options = {
            margin: 10,
            filename: 'Curriculum_Vitae_Personalizado.pdf',
            image: { type: 'jpeg', quality: 0.98 },
            html2canvas: { 
                scale: 2,
                logging: true,
                letterRendering: true,
                useCORS: true 
            },
            jsPDF: { 
                unit: 'mm', 
                format: 'a4', 
                orientation: 'portrait'
            }
        };

        html2pdf()
            .set(options)
            .from(cvContent)
            .save();
    });
});