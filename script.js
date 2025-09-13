// script.js
    const IMGBB_KEY = 'd1a61f457bc2d73309d7fdfebd8ddab3';
    const GROQ_KEY = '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';
    const docEl = document.documentElement;
    const themeToggle = document.getElementById('themeToggle');
    const themeIcon = document.getElementById('themeIcon');
    const body = document.body;
    const input = document.getElementById('imageInput');
    const preview = document.getElementById('imagePreview');
    const loader = document.getElementById('loader');
    const results = document.getElementById('resultsContainer');

    // Theme handling
    const savedTheme = localStorage.getItem('theme') || 'light';
    docEl.setAttribute('data-theme', savedTheme);
    if (savedTheme === 'dark') themeIcon.classList.replace('fa-moon', 'fa-sun');
    themeToggle.onclick = () => {
      const next = docEl.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      docEl.setAttribute('data-theme', next);
      localStorage.setItem('theme', next);
      themeIcon.classList.toggle('fa-moon');
      themeIcon.classList.toggle('fa-sun');
      themeIcon.classList.add('animate');
      body.classList.add('theme-transition');
      setTimeout(() => body.classList.remove('theme-transition'), 600);
    };
    themeIcon.addEventListener('animationend', () => themeIcon.classList.remove('animate'), { once: true });

    // Upload handler
    input.onchange = e => {
      const file = e.target.files[0];
      if (!file) return;
      loader.style.display = 'block';
      preview.style.display = 'none';
      results.style.display = 'none';
      uploadImage(file);
    };

    async function uploadImage(file) {
      const formData = new FormData();
      formData.append('image', file);
      try {
        const res = await fetch(`https://api.imgbb.com/1/upload?key=${IMGBB_KEY}`, { method: 'POST', body: formData });
        const json = await res.json();
        const imageUrl = json.data.image.url;
        preview.src = imageUrl;
        preview.style.display = 'block';
        analyzeImage(imageUrl);
      } catch (err) {
        console.error(err);
        loader.style.display = 'none';
        alert('Image upload failed.');
      }
    }

    async function analyzeImage(url) {
      try {
        const payload = {
          messages: [{ role: 'user', content: [{ type: 'text', text: 'Give calories of each item in this image in this below JSON format only\n {items:[{item_name:name of item, total_calories: in gm, total_protein: in gm , total_carbs: in gm ,total_fats:in gm},...]}\n' }, { type: 'image_url', image_url: { url } }]}],
          model: 'meta-llama/llama-4-scout-17b-16e-instruct',
          temperature: 0.3,
          max_completion_tokens: 1024,
          top_p: 1,
          stream: false,
          response_format: { type: 'json_object' }
        };
        const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${GROQ_KEY}` },
          body: JSON.stringify(payload)
        });
        const result = await res.json();
        const content = result.choices[0].message.content;
        const data = typeof content === 'string' ? JSON.parse(content) : content;
        loader.style.display = 'none';
        showResults(data.items);
      } catch (err) {
        console.error(err);
        loader.style.display = 'none';
        alert('Analysis failed.');
      }
    }

    function showResults(items) {
      results.innerHTML = '';
      items.forEach(item => {
        const card = document.createElement('div'); 
        card.className = 'nutrition-card';
        
        // Title and progress container
        const titleContainer = document.createElement('div');
        titleContainer.style.display = 'flex';
        titleContainer.style.justifyContent = 'space-between';
        titleContainer.style.alignItems = 'center';
        titleContainer.style.marginBottom = '1rem';

        const title = document.createElement('h3'); 
        title.textContent = item.item_name; 
        
        // Circular progress
        const pct = Math.min((item.total_calories / 500) * 100, 100);
        const circleContainer = document.createElement('div'); 
        circleContainer.className = 'progress-circle';
        
        const svgNS = 'http://www.w3.org/2000/svg';
        const svg = document.createElementNS(svgNS, 'svg'); 
        svg.setAttribute('viewBox', '0 0 36 36');
        
        // Background circle
        const bg = document.createElementNS(svgNS, 'circle'); 
        bg.setAttribute('class', 'bg'); 
        bg.setAttribute('cx', '18'); 
        bg.setAttribute('cy', '18'); 
        bg.setAttribute('r', '15.9155');
        
        // Progress circle
        const fg = document.createElementNS(svgNS, 'circle'); 
        fg.setAttribute('class', 'progress'); 
        fg.setAttribute('cx', '18'); 
        fg.setAttribute('cy', '18'); 
        fg.setAttribute('r', '15.9155');
        
        const circumference = 2 * Math.PI * 15.9155;
        fg.style.strokeDasharray = circumference;
        fg.style.strokeDashoffset = ((100 - pct) / 100) * circumference;
        
        // Text
        const txt = document.createElement('div'); 
        txt.className = 'progress-text';
        txt.textContent = `${Math.round(pct)}%`;

        svg.appendChild(bg);
        svg.appendChild(fg);
        circleContainer.appendChild(svg);
        circleContainer.appendChild(txt);
        
        titleContainer.appendChild(title);
        titleContainer.appendChild(circleContainer);
        card.appendChild(titleContainer);

        // Rest of the nutrient items...
        ['Calories', 'Protein', 'Carbs', 'Fats'].forEach(key => {
          const field = document.createElement('div'); 
          field.className = 'nutrition-item';
          const k = key.toLowerCase();
          const span1 = document.createElement('span'); 
          span1.textContent = key + ':';
          const span2 = document.createElement('span'); 
          span2.textContent = item[`total_${k}`] + (k === 'calories' ? ' kcal' : ' g');
          field.appendChild(span1); 
          field.appendChild(span2);
          card.appendChild(field);
        });
        results.appendChild(card);
      });
      results.style.display = 'grid';
    }
