$(function () {

    // =====================================
    // 1. AUTOMATIC YEAR UPDATE
    // =====================================

    $("#year").text(new Date().getFullYear());


    // =====================================
    // 2. MOBILE NAVIGATION MENU
    // =====================================

    $(".menu-toggle").on("click", function () {

        $(".navbar").toggleClass("open");

        const isOpen = $(".navbar").hasClass("open");

        $(this).attr("aria-expanded", isOpen);

    });

    $(".navbar a").on("click", function () {

        $(".navbar").removeClass("open");

        $(".menu-toggle").attr("aria-expanded", "false");

    });


    // =====================================
    // 3. LIGHT / DARK THEME
    // =====================================

    const savedTheme = localStorage.getItem("portfolioTheme");

    if (savedTheme === "light") {
        $("body").addClass("light");
    }

    $(".theme-toggle").on("click", function () {

        $("body").toggleClass("light");

        const currentTheme = $("body").hasClass("light")
            ? "light"
            : "dark";

        localStorage.setItem("portfolioTheme", currentTheme);

    });


    // =====================================
    // 4. SCROLL REVEAL ANIMATION
    // =====================================

    function reveal() {

        $(".reveal").each(function () {

            const elementTop = this.getBoundingClientRect().top;

            if (elementTop < window.innerHeight * 0.9) {

                $(this).addClass("visible");

            }

        });

    }

    reveal();


    // =====================================
    // 5. SCROLL PROGRESS BAR
    // =====================================

    function updateProgress() {

        const docHeight =
            $(document).height() - $(window).height();

        const scrollTop = $(window).scrollTop();

        const progress = docHeight > 0
            ? (scrollTop / docHeight) * 100
            : 0;

        $("#progress").css("width", progress + "%");

    }

    updateProgress();

    $(window).on("scroll resize", function () {

        reveal();

        updateProgress();

    });


    // =====================================
    // 6. BASIC SLIDESHOW
    // =====================================

    const slides = $(".slide");

    const slideDots = $(".slide-dots");

    if (slides.length) {

        let currentSlide = 0;

        let basicAutoPlay = null;

        // Create slideshow dots

        if (slideDots.length) {

            let dotsHTML = "";

            slides.each(function (index) {

                dotsHTML += `
                    <button
                        type="button"
                        class="slide-dot ${index === 0 ? "active" : ""}"
                        data-i="${index}"
                        aria-label="Show slide ${index + 1}">
                    </button>
                `;

            });

            slideDots.html(dotsHTML);

        }


        // Show selected slide

        function showBasicSlide(index) {

            currentSlide =
                (index + slides.length) % slides.length;

            slides.removeClass("active");

            slides.eq(currentSlide).addClass("active");

            $(".slide-dot")
                .removeClass("active")
                .eq(currentSlide)
                .addClass("active");

        }


        // Dot click event

        $(document).on("click", ".slide-dot", function () {

            showBasicSlide(Number($(this).attr("data-i")));

        });


        // Automatic slideshow

        function startBasicAutoPlay() {

            clearInterval(basicAutoPlay);

            basicAutoPlay = setInterval(function () {

                showBasicSlide(currentSlide + 1);

            }, 3500);

        }

        if (slides.length > 1) {

            startBasicAutoPlay();

        }

    }


    // =====================================
    // 7. PORTFOLIO IMAGE SLIDER
    // =====================================

    const slider = document.getElementById("portfolioSlider");

    if (slider) {

        const pSlides =
            slider.querySelectorAll(".portfolio-slide");

        const dotsContainer =
            slider.querySelector(".slider-dots");

        const prevBtn =
            slider.querySelector(".slider-prev");

        const nextBtn =
            slider.querySelector(".slider-next");

        const slideNumber =
            document.getElementById("slideNumber");

        const slideTitle =
            document.getElementById("slideTitle");


        const titles = [
            "Modern Web Design",
            "Responsive Websites",
            "Full-Stack Development",
            "Creative Digital Projects"
        ];


        let pCurrent = 0;

        let autoPlay = null;


        // Stop if no slides exist

        if (pSlides.length > 0) {


            // Create navigation dots

            let dots = [];

            if (dotsContainer) {

                pSlides.forEach(function (slide, index) {

                    const dot = document.createElement("button");

                    dot.type = "button";

                    dot.className = "slider-dot";

                    dot.setAttribute(
                        "aria-label",
                        "Show image " + (index + 1)
                    );

                    dot.addEventListener("click", function () {

                        showPortfolioSlide(index);

                        startAutoPlay();

                    });

                    dotsContainer.appendChild(dot);

                    dots.push(dot);

                });

            }


            // Display slide

            function showPortfolioSlide(index) {

                pCurrent =
                    (index + pSlides.length) % pSlides.length;


                pSlides.forEach(function (slide, i) {

                    slide.classList.toggle(
                        "active",
                        i === pCurrent
                    );

                });


                dots.forEach(function (dot, i) {

                    dot.classList.toggle(
                        "active",
                        i === pCurrent
                    );

                });


                // Update slide number

                if (slideNumber) {

                    slideNumber.textContent =
                        String(pCurrent + 1).padStart(2, "0") +
                        " / " +
                        String(pSlides.length).padStart(2, "0");

                }


                // Update slide title

                if (slideTitle) {

                    slideTitle.textContent =
                        titles[pCurrent] || "Portfolio Project";

                }

            }


            // Previous / Next slide

            function changeSlide(step) {

                showPortfolioSlide(pCurrent + step);

            }


            // Automatic slider

            function startAutoPlay() {

                clearInterval(autoPlay);

                if (pSlides.length > 1) {

                    autoPlay = setInterval(function () {

                        changeSlide(1);

                    }, 3500);

                }

            }


            function stopAutoPlay() {

                clearInterval(autoPlay);

            }


            // Previous button

            if (prevBtn) {

                prevBtn.addEventListener("click", function () {

                    changeSlide(-1);

                    startAutoPlay();

                });

            }


            // Next button

            if (nextBtn) {

                nextBtn.addEventListener("click", function () {

                    changeSlide(1);

                    startAutoPlay();

                });

            }


            // Pause on mouse hover

            slider.addEventListener("mouseenter", stopAutoPlay);

            slider.addEventListener("mouseleave", startAutoPlay);


            // Pause on keyboard focus

            slider.addEventListener("focusin", stopAutoPlay);

            slider.addEventListener("focusout", function () {

                setTimeout(function () {

                    if (!slider.contains(document.activeElement)) {

                        startAutoPlay();

                    }

                }, 0);

            });


            // Initialize slider

            showPortfolioSlide(0);

            startAutoPlay();

        }

    }


    // =====================================
    // 8. CONTACT FORM VALIDATION
    // =====================================

    $("#contactForm").on("submit", function (e) {

        e.preventDefault();


        const name = $.trim($("#name").val() || "");

        const email = $.trim($("#email").val() || "");

        const message = $.trim($("#message").val() || "");


        const formMsg = $("#formMsg");


        // Empty field validation

        if (!name || !email || !message) {

            formMsg
                .text("Please fill in all fields.")
                .css("color", "#ff8d8d");

            return;

        }


        // Email validation

        const emailPattern =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {

            formMsg
                .text("Please enter a valid email address.")
                .css("color", "#ff8d8d");

            return;

        }


        // Success message

        formMsg
            .text(
                "Form validated successfully. Email/backend connection is required to receive messages."
            )
            .css("color", "#b9ff3f");

    });


    // =====================================
    // 9. END OF MAIN JAVASCRIPT
    // =====================================

});
