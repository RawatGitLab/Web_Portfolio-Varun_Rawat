
      // Spread the particles more
    const PARTICLE_COUNT = 220;
    const PARTICLE_SIZE = 1.7;
    const PARTICLE_AREA = 350; // much larger area for more spread
    let scene, camera, renderer, points, geometry, material, velocities = [], mouse = {x:0, y:0};
    let currentTheme = document.body.classList.contains('dark-theme') ? 'dark' : 'light';
    function getParticleMaterial(theme) 
    {
        return new THREE.PointsMaterial({
          color: theme === 'dark' ? 0x00fff7 : 0x005479, // cyan for dark, blue for light
          size: PARTICLE_SIZE,
          transparent: true,
          opacity: theme === 'dark' ? 0.88 : 0.62,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
        });
    }
    function initParticlesBG(theme) 
    {
        const width = window.innerWidth;
        const height = window.innerHeight;
        scene = new THREE.Scene();
        camera = new THREE.PerspectiveCamera(75, width / height, 1, 1000);
        camera.position.z = 230;
        renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
        renderer.setClearColor(0x000000, 0);
        renderer.setSize(width, height);
        document.getElementById('particles-bg').appendChild(renderer.domElement);
        geometry = new THREE.BufferGeometry();
        const positions = [];
        velocities = [];
        for (let i = 0; i < PARTICLE_COUNT; i++) 
        {
            // More spread: use a sphere or large cube
            const r = Math.cbrt(Math.random()) * (PARTICLE_AREA/2);
            const theta = Math.random() * Math.PI * 2;
            const phi = Math.acos(2 * Math.random() - 1);
            const x = r * Math.sin(phi) * Math.cos(theta);
            const y = r * Math.sin(phi) * Math.sin(theta);
            const z = r * Math.cos(phi);
            positions.push(x, y, z);
            velocities.push(
            (Math.random() - 0.5) * 0.22,
            (Math.random() - 0.5) * 0.22,
            (Math.random() - 0.5) * 0.22
          );
        }
        geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
        material = getParticleMaterial(theme);
        points = new THREE.Points(geometry, material);
        scene.add(points);
        window.addEventListener('mousemove', onMouseMove);
        window.addEventListener('resize', onResize);
        animate();
    }
    function onMouseMove(e) 
    {
        mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
        mouse.y = -(e.clientY / window.innerHeight) * 2 + 1;
    }
    function onResize() 
    {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    }

    function animate() 
    {
        const pos = geometry.attributes.position;
        for (let i = 0; i < PARTICLE_COUNT; i++) 
        {
          let idx = i * 3;
          pos.array[idx]   += velocities[idx]   * 0.7;
          pos.array[idx+1] += velocities[idx+1] * 0.7;
          pos.array[idx+2] += velocities[idx+2] * 0.7;
          // Boundaries (keep in a large box)
          for (let j = 0; j < 3; j++) 
            {
                if (pos.array[idx+j] > PARTICLE_AREA/2 || pos.array[idx+j] < -PARTICLE_AREA/2) 
                    {
                        velocities[idx+j] = -velocities[idx+j];
                    }
            }
        }
        pos.needsUpdate = true;
        camera.position.x += (mouse.x * 40 - camera.position.x) * 0.03;
        camera.position.y += (mouse.y * 40 - camera.position.y) * 0.03;
        camera.lookAt(scene.position);
        renderer.render(scene, camera);
        requestAnimationFrame(animate);
    }
    // Remove previous particles renderer and scene
    function clearParticlesBG() 
    {
        if (renderer) 
        {
          renderer.dispose();
          if (renderer.domElement && renderer.domElement.parentNode) 
            {
                renderer.domElement.parentNode.removeChild(renderer.domElement);
            }
        }
        if (geometry) geometry.dispose();
        if (material) material.dispose();
        scene = camera = renderer = points = geometry = material = null;
    }
    // Theme change listener
    function updateParticlesTheme(theme) 
    {
        if (material) 
        {
          // Dispose of old material
          material.dispose();
          // Replace with new material
          material = getParticleMaterial(theme);
          points.material = material;
        }
    }
    document.addEventListener("DOMContentLoaded", function() 
    {
        initParticlesBG(currentTheme);
    });
    // Theme toggle integration
    const themeToggle = document.getElementById("theme-button");
    if (themeToggle) 
    {
        themeToggle.addEventListener("click", () => {
        setTimeout(() => 
        {
            currentTheme = document.body.classList.contains('light-theme') ? 'light' : 'dark';
            updateParticlesTheme(currentTheme);
        }, 350);
        });
    }

    /*==================== MENU SHOW Y HIDDEN ====================*/
    const navMenu = document.getElementById("nav-menu"),
    navToggle = document.getElementById("nav-toggle"),
    navClose = document.getElementById("nav-close");
        /*===== MENU SHOW =====*/
        /* Validate if constant exists */
        if (navToggle) 
        {
            navToggle.addEventListener("click", () => {
            navMenu.classList.add("show-menu");
            });
        }
        /*===== MENU HIDDEN =====*/
        /* Validate if constant exists */
        if (navClose) 
        {
            navClose.addEventListener("click", () => 
            {
                navMenu.classList.remove("show-menu");
            });
        }
    
    /*==================== REMOVE MENU MOBILE ====================*/
    const navLink = document.querySelectorAll(".nav__link");
    function linkAction() 
    {
        const navMenu = document.getElementById("nav-menu");
        // When we click on each nav__link, we remove the show-menu class
        navMenu.classList.remove("show-menu");
    }
    navLink.forEach((n) => n.addEventListener("click", linkAction));
    
    /*==================== ACCORDION SKILLS ====================*/
    const skillsContent = document.getElementsByClassName("skills__content"),
    skillsHeader = document.querySelectorAll(".skills__header");

    function toggleSkills() 
    {
        let itemClass = this.parentNode.className;
        for (i = 0; i < skillsContent.length; i++) 
        {
            skillsContent[i].className = "skills__content skills__close";
        }
        if (itemClass === "skills__content skills__close") 
        {
            this.parentNode.className = "skills__content skills__open";
        }
    }
    skillsHeader.forEach((el) => 
    {
        el.addEventListener("click", toggleSkills);
    });

    /*==================== QUALIFICATION TABS ====================*/
    const tabs = document.querySelectorAll("[data-target]");
    const tabContents = document.querySelectorAll("[data-content]");
    tabs.forEach((tab) => 
    {
        tab.addEventListener("click", () => 
        {
            const target = document.querySelector(tab.dataset.target);
            if (!target) return;
            tabContents.forEach((content) => 
            {
                content.classList.remove("qualification__active");
            });
            tabs.forEach((t) => 
            {
                t.classList.remove("qualification__active");
            });
            target.classList.add("qualification__active");
            tab.classList.add("qualification__active");
        });
    });

   /*==================== SHOW SCROLL UP ====================*/
    function scrollUp() 
    {
        const scrollUp = document.getElementById("scroll-up");
        // When the scroll is higher than 560 viewport height, add the show-scroll class to the a tag with the scroll-top class
        if (this.scrollY >= 560) scrollUp.classList.add("show-scroll");
            else scrollUp.classList.remove("show-scroll");
    }
    window.addEventListener("scroll", scrollUp);

    /*==================== DARK LIGHT THEME ====================*/
    const themeButton = document.getElementById("theme-button");
    const darkTheme = "dark-theme";
    const iconTheme = "uil-sun";
    
    // Previously selected topic (if user selected)
    const selectedTheme = localStorage.getItem("selected-theme");
    const selectedIcon = localStorage.getItem("selected-icon");

    // We obtain the current theme that the interface has by validating the dark-theme class
    const getCurrentTheme = () =>
        document.body.classList.contains(darkTheme) ? "dark" : "light";
    const getCurrentIcon = () =>
        themeButton.classList.contains(iconTheme) ? "uil-moon" : "uil-sun";

    // We validate if the user previously chose a topic
    if (selectedTheme) 
    {
        // If the validation is fulfilled, we ask what the issue was to know if we activated or deactivated the dark
        document.body.classList[selectedTheme === "dark" ? "add" : "remove"](darkTheme);
        themeButton.classList[selectedIcon === "uil-moon" ? "add" : "remove"](iconTheme);
    }

    // Activate / deactivate the theme manually with the button
    themeButton.addEventListener("click", () => 
    {
        // Add or remove the dark / icon theme
        document.body.classList.toggle(darkTheme);
        themeButton.classList.toggle(iconTheme);
        // We save the theme and the current icon that the user chose
        localStorage.setItem("selected-theme", getCurrentTheme());
        localStorage.setItem("selected-icon", getCurrentIcon());
    });