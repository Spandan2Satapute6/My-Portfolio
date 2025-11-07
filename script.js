// ============================================
// Navigation Toggle (Mobile)
// ============================================
$(document).ready(function() {
    // Hamburger menu toggle
    $('.hamburger').on('click', function() {
        $('.nav-menu').toggleClass('active');
        $(this).toggleClass('active');
    });

    // Close menu when clicking outside
    $(document).on('click', function(e) {
        if (!$(e.target).closest('.navbar').length) {
            $('.nav-menu').removeClass('active');
            $('.hamburger').removeClass('active');
        }
    });

    // Smooth scroll for anchor links
    $('a[href^="#"]').on('click', function(e) {
        var target = $(this.getAttribute('href'));
        if (target.length) {
            e.preventDefault();
            $('html, body').stop().animate({
                scrollTop: target.offset().top - 70
            }, 1000);
        }
    });

    // Active navigation link highlighting
    var currentPage = window.location.pathname.split('/').pop() || 'index.html';
    $('.nav-menu a').each(function() {
        var linkPage = $(this).attr('href');
        if (linkPage === currentPage) {
            $(this).addClass('active');
        }
    });

    // ============================================
    // Print Resume Functionality
    // ============================================
    $('#printResume').on('click', function() {
        window.print();
    });

    // ============================================
    // Animate Skill Bars on Scroll
    // ============================================
    function animateSkillBars() {
        $('.skill-progress').each(function() {
            var $this = $(this);
            var width = $this.data('width') || $this.css('width');
            
            // Reset width for animation
            $this.css('width', '0');
            
            // Animate when in viewport
            var observer = new IntersectionObserver(function(entries) {
                entries.forEach(function(entry) {
                    if (entry.isIntersecting) {
                        $this.animate({
                            width: width
                        }, 1500, 'easeOutQuart');
                        observer.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.5 });
            
            observer.observe($this[0]);
        });
    }

    // Initialize skill bar animation if on bio page
    if ($('.skill-progress').length > 0) {
        animateSkillBars();
    }

    // ============================================
    // Scroll Animations
    // ============================================
    function animateOnScroll() {
        $('.about-card, .link-card, .timeline-item, .education-item, .bio-item').each(function() {
            var $this = $(this);
            var elementTop = $this.offset().top;
            var elementBottom = elementTop + $this.outerHeight();
            var viewportTop = $(window).scrollTop();
            var viewportBottom = viewportTop + $(window).height();

            if (elementBottom > viewportTop && elementTop < viewportBottom) {
                $this.addClass('animate-in');
            }
        });
    }

    // Run on scroll
    $(window).on('scroll', function() {
        animateOnScroll();
    });

    // Run on page load
    animateOnScroll();

    // ============================================
    // Navbar Background on Scroll
    // ============================================
    $(window).on('scroll', function() {
        if ($(window).scrollTop() > 50) {
            $('.navbar').addClass('scrolled');
        } else {
            $('.navbar').removeClass('scrolled');
        }
    });

    // ============================================
    // Form Validation (if forms are added later)
    // ============================================
    $('form').on('submit', function(e) {
        var isValid = true;
        $(this).find('input[required], textarea[required]').each(function() {
            if ($(this).val() === '') {
                isValid = false;
                $(this).addClass('error');
            } else {
                $(this).removeClass('error');
            }
        });
        
        if (!isValid) {
            e.preventDefault();
            alert('Please fill in all required fields.');
        }
    });

    // ============================================
    // Loading Animation
    // ============================================
    $(window).on('load', function() {
        $('body').addClass('loaded');
    });

    // ============================================
    // Tooltip Functionality (if needed)
    // ============================================
    $('[data-tooltip]').hover(
        function() {
            var tooltip = $('<div class="tooltip">' + $(this).data('tooltip') + '</div>');
            $('body').append(tooltip);
            var pos = $(this).offset();
            tooltip.css({
                top: pos.top - tooltip.outerHeight() - 10,
                left: pos.left + ($(this).outerWidth() / 2) - (tooltip.outerWidth() / 2)
            });
        },
        function() {
            $('.tooltip').remove();
        }
    );

    // ============================================
    // Copy to Clipboard (for contact info)
    // ============================================
    $('.copy-to-clipboard').on('click', function(e) {
        e.preventDefault();
        var text = $(this).text();
        var $temp = $('<input>');
        $('body').append($temp);
        $temp.val(text).select();
        document.execCommand('copy');
        $temp.remove();
        
        // Show feedback
        var $feedback = $('<span class="copy-feedback">Copied!</span>');
        $(this).append($feedback);
        setTimeout(function() {
            $feedback.fadeOut(function() {
                $(this).remove();
            });
        }, 2000);
    });

    // ============================================
    // Back to Top Button
    // ============================================
    // Create back to top button
    $('body').append('<button id="backToTop" class="back-to-top"><i class="fas fa-arrow-up"></i></button>');
    
    $(window).on('scroll', function() {
        if ($(window).scrollTop() > 300) {
            $('#backToTop').fadeIn();
        } else {
            $('#backToTop').fadeOut();
        }
    });

    $('#backToTop').on('click', function() {
        $('html, body').animate({
            scrollTop: 0
        }, 800);
    });

    // ============================================
    // Lazy Loading Images (if images are added)
    // ============================================
    if ('IntersectionObserver' in window) {
        var imageObserver = new IntersectionObserver(function(entries, observer) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    var img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.remove('lazy');
                    imageObserver.unobserve(img);
                }
            });
        });

        document.querySelectorAll('img.lazy').forEach(function(img) {
            imageObserver.observe(img);
        });
    }
});

// ============================================
// Additional CSS for JavaScript features
// ============================================
var style = document.createElement('style');
style.textContent = `
    .animate-in {
        animation: fadeInUp 0.6s ease-out forwards;
    }

    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }

    .navbar.scrolled {
        box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.15);
    }

    .back-to-top {
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        background: linear-gradient(135deg, #2563eb, #7c3aed);
        color: white;
        border: none;
        border-radius: 50%;
        cursor: pointer;
        display: none;
        align-items: center;
        justify-content: center;
        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.3);
        transition: all 0.3s ease;
        z-index: 999;
    }

    .back-to-top:hover {
        transform: translateY(-5px);
        box-shadow: 0 6px 12px rgba(0, 0, 0, 0.4);
    }

    .copy-feedback {
        margin-left: 10px;
        color: #10b981;
        font-size: 0.9rem;
        animation: fadeIn 0.3s ease;
    }

    .tooltip {
        position: absolute;
        background: #1f2937;
        color: white;
        padding: 8px 12px;
        border-radius: 6px;
        font-size: 0.9rem;
        z-index: 10000;
        pointer-events: none;
        white-space: nowrap;
    }

    .tooltip::after {
        content: '';
        position: absolute;
        top: 100%;
        left: 50%;
        transform: translateX(-50%);
        border: 5px solid transparent;
        border-top-color: #1f2937;
    }

    input.error,
    textarea.error {
        border-color: #ef4444 !important;
        box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.1) !important;
    }

    @media (max-width: 768px) {
        .back-to-top {
            bottom: 20px;
            right: 20px;
            width: 45px;
            height: 45px;
        }
    }
`;
document.head.appendChild(style);


