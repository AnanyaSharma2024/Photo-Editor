const filters = { 
    brightness: { value: 100, min: 0, max: 200, unit: '%' },
    contrast: { value: 100, min: 0, max: 200, unit: '%' },
    saturation: { value: 100, min: 0, max: 200, unit: '%' },
    hueRotation: { value: 0, min: 0, max: 360, unit: 'deg' },
    blur: { value: 0, min: 0, max: 20, unit: 'px' },
    grayscale: { value: 0, min: 0, max: 100, unit: '%' },
    sepia: { value: 0, min: 0, max: 100, unit: '%' },
    opacity: { value: 100, min: 0, max: 100, unit: '%' },
    invert: { value: 0, min: 0, max: 100, unit: '%' },
};

const defaultFilters = {
    brightness: 100,
    contrast: 100,
    saturation: 100,
    hueRotation: 0,
    blur: 0,
    grayscale: 0,
    sepia: 0,
    opacity: 100,
    invert: 0,
};


const filterContainer = document.querySelector('.filters');
const imageCanvas = document.querySelector('#image-canvas');
const imgInput = document.querySelector('#image-input');
const canvasCtx = imageCanvas.getContext('2d');
const imagePlaceholder = document.querySelector('.placeholder');
let file = null;
let image = null;
const resetBtn = document.querySelector('#reset-btn');
const downloadBtn = document.querySelector('#download-btn');
const presetsContainer = document.querySelector('.presets');





function createFilterElement(name, config) {
    const div = document.createElement('div');
    div.classList.add('filter');

    const p = document.createElement('p');
    p.innerText = name;

    const input = document.createElement('input');
    input.type = 'range';
    input.min = config.min;
    input.max = config.max;
    input.value = config.value;
    input.name = name;

    div.appendChild(p);
    div.appendChild(input);

    input.addEventListener('input', (e) => {
        filters[name].value = input.value;
         if(image){
            applyFilters();
         }
    });

    return div; 
}

Object.keys(filters).forEach(key => {
    const filterElement = createFilterElement(key, filters[key]);
    filterContainer.appendChild(filterElement);
});

imgInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    imagePlaceholder.style.display = 'none';

    const img = new Image();
    img.src = URL.createObjectURL(file);
     img.onload = () => {
        // hide placeholder
        imagePlaceholder.style.display = 'none';
        // show canvas
        imageCanvas.style.display = 'block';
        // resize canvas
        image = img;
        imageCanvas.width = img.width;
        imageCanvas.height = img.height;
        // draw image
        canvasCtx.clearRect(0, 0, imageCanvas.width, imageCanvas.height);
        canvasCtx.drawImage(img, 0, 0);
    };
});

function applyFilters() {
    canvasCtx.clearRect(0, 0, imageCanvas.width, imageCanvas.height);
    canvasCtx.filter = `
    brightness(${filters.brightness.value}${filters.brightness.unit}) 
    contrast(${filters.contrast.value}${filters.contrast.unit}) 
    saturate(${filters.saturation.value}${filters.saturation.unit})
    hue-rotate(${filters.hueRotation.value}${filters.hueRotation.unit})
    blur(${filters.blur.value}${filters.blur.unit})
    grayscale(${filters.grayscale.value}${filters.grayscale.unit})
    sepia(${filters.sepia.value}${filters.sepia.unit})
    invert(${filters.invert.value}${filters.invert.unit})
    opacity(${filters.opacity.value}${filters.opacity.unit})
    `.trim();

    canvasCtx.drawImage(image, 0, 0);
}

resetBtn.addEventListener('click', () => {
    Object.keys(filters).forEach(key => {
        filters[key].value = defaultFilters[key];

        const slider = document.querySelector(`input[name="${key}"]`);
        if (slider) slider.value = defaultFilters[key];
    });

    applyFilters();
});

downloadBtn.addEventListener('click', () => {
    const link = document.createElement('a');
    link.download = 'edited-image.png';
    link.href = imageCanvas.toDataURL();
    link.click();
});

const presets = {
    normal: {
        brightness: 100,
        contrast: 100,
        saturation: 100,
        hueRotation: 0,
        blur: 0,
        grayscale: 0,
        sepia: 0,
        opacity: 100,
        invert: 0,
    },

    vintage: {
        brightness: 102,
        contrast: 95,
        saturation: 92,
        hueRotation: 5,
        blur: 0,
        grayscale: 5,
        sepia: 20,
        opacity: 100,
        invert: 0,
    },

    blackWhite: {
        brightness: 105,
        contrast: 115,
        saturation: 0,
        hueRotation: 0,
        blur: 0,
        grayscale: 100,
        sepia: 0,
        opacity: 100,
        invert: 0,
    },

    warm: {
        brightness: 102,
        contrast: 102,
        saturation: 108,
        hueRotation: 8,
        blur: 0,
        grayscale: 0,
        sepia: 8,
        opacity: 100,
        invert: 0,
    },

    faded: {
        brightness: 108,
        contrast: 88,
        saturation: 85,
        hueRotation: 0,
        blur: 0,
        grayscale: 5,
        sepia: 5,
        opacity: 100,
        invert: 0,
    },

    cinematic: {
        brightness: 98,
        contrast: 115,
        saturation: 105,
        hueRotation: 3,
        blur: 0,
        grayscale: 3,
        sepia: 3,
        opacity: 100,
        invert: 0,
    },

    dramatic: {
        brightness: 95,
        contrast: 120,
        saturation: 108,
        hueRotation: 0,
        blur: 0,
        grayscale: 0,
        sepia: 0,
        opacity: 100,
        invert: 0,
    },

    softGlow: {
        brightness: 108,
        contrast: 95,
        saturation: 102,
        hueRotation: 0,
        blur: 0.5,
        grayscale: 0,
        sepia: 4,
        opacity: 100,
        invert: 0,
    },

    retro: {
        brightness: 104,
        contrast: 92,
        saturation: 88,
        hueRotation: 10,
        blur: 0.5,
        grayscale: 3,
        sepia: 22,
        opacity: 100,
        invert: 0,
    },

    washed: {
        brightness: 112,
        contrast: 85,
        saturation: 80,
        hueRotation: 0,
        blur: 0,
        grayscale: 8,
        sepia: 5,
        opacity: 100,
        invert: 0,
    },
};


Object.keys(presets).forEach(presetName => {
    const presentButton = document.createElement('button');
    presentButton.classList.add('btn');                                                                                      
    presentButton.innerText = presetName;
    presetsContainer.appendChild(presentButton);

    presentButton.addEventListener('click', () => {
    if (!image) return;

    const preset = presets[presetName];

    Object.keys(preset).forEach(key => {
        // update filter value
        filters[key].value = preset[key];

        // update slider UI
        const slider = document.querySelector(`input[name="${key}"]`);
        if (slider) slider.value = preset[key];
    });

    // 🔥 APPLY FILTERS
    applyFilters();
});

});

