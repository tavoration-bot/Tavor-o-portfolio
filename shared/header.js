/* Shared site header (logo, Work, AbouTavor, ContacTavor + contact bubble).
   Every page loads this file in <head> and puts one line where the header goes:
     <site-header current="home" root=""></site-header>       (home page)
     <site-header current="about" root="../"></site-header>   (a page one folder down)
   current: which page this is (home, about, or a case-study name).
   root: the path from this page back to the site root. */
(function(){
  var TEMPLATE="<header class=\"site-header\">\n  <a class=\"site-logo\" id=\"site-logo\" href=\"{{home}}\" aria-label=\"Tavor Olivier, home\">\n    <svg class='nl2' viewBox='24 101 575.5 93.5' aria-hidden='true' focusable='false'><g class='nl2-stem'><path transform='translate(25 102)' d='M40.2289 3.75 L47.6751 3.75 L47.6751 86.25 C47.6751 88.3211 46.0082 90 43.952 90 C41.8958 90 40.2289 88.3211 40.2289 86.25 Z'/></g><g class='nl2-line' transform='translate(106.25 105.75)'><path pathLength='1' d='M -77.5 0 L 184.01316833496094 0 C 196.43749523162842 0 205.96517944335938 9.633000373840332 205.96517944335938 21.950000762939453 L 205.96517944335938 35.12565612792969 C 205.96517944335938 59.855024337768555 205.29302763938904 66.79182767868042 203.94871520996094 71.41941833496094 C 202.64715933799744 75.8669114112854 200.82480263710022 78.84922516345978 198.48165893554688 80.36631774902344 C 196.22574305534363 81.78878283500671 193.5576479434967 82.5 190.47735595703125 82.5 C 187.4825782775879 82.5 184.83499360084534 81.78878283500671 182.53460693359375 80.36631774902344 C 180.27869153022766 78.84922516345978 178.478560090065 75.8669114112854 177.13424682617188 71.41941833496094 C 175.83269119262695 66.79182767868042 175.18191528320312 59.89776420593262 175.18191528320312 50.73720932006836 L 175.18191528320312 15.949999809265137'/></g><g class='nl2-mono'><path transform='translate(25 102)' d='M3.74172 0 L85.2631 0 C 99.7968 0 110.9999 11.5 110.9999 25.7 L 110.9999 52.0513 C 110.9999 63.1624 110.1448 71.453 108.4345 76.9231 C 106.8097 82.2222 104.5436 85.7265 101.6362 87.4359 C 98.8142 89.1453 95.4792 90 91.6311 90 C 87.954 90 84.7044 89.1453 81.8825 87.4359 C 79.0605 85.7265 76.7944 82.2222 75.0842 76.9231 C 73.4594 71.453 72.647 63.2479 72.647 52.3077 L 72.647 23.485 A 3.785 3.785 0 0 1 80.2167 23.485 L 80.2167 56.6667 C 80.2167 64.0476 80.7058 69.6307 81.6842 73.4158 C 82.6626 77.0116 83.9967 79.4719 85.6866 80.7967 C 87.4654 81.9323 89.511 82.5 91.8235 82.5 C 94.1359 82.5 96.1371 81.9323 97.827 80.7967 C 99.6058 79.4719 100.9844 77.0116 101.9628 73.4158 C 102.9411 69.6307 103.4303 64.0476 103.4303 56.6667 L 103.4303 25.7 C 103.4303 15.266 95.578 7.5 85.2631 7.5 L47.6751 7.49999 L47.6751 86.25 C47.6751 88.3211 46.0082 90 43.952 90 C41.8958 90 40.2289 88.3211 40.2289 86.25 L40.2289 7.49999 L3.74172 7.49999 C-1.24724 7.49999 -1.24724 0 3.74172 0 Z'/></g><g class='nl2-x' style='--sx:-134px'><g class='nl2-y' style='--d:2.15s'><path transform='translate(216.873 134.935)' d='M11.639 57.856 C9.90633 57.856 8.136 57.5923 6.328 57.065 C4.59533 56.613 3.08867 55.5207 1.808 53.788 C0.602665 51.98 0 49.1927 0 45.426 L0 40.002 C0 36.2353 1.13 33.222 3.39 30.962 C5.72533 28.6267 8.88933 26.555 12.882 24.747 C15.4433 23.4663 17.515 22.3363 19.097 21.357 C20.7543 20.3777 21.9973 19.2853 22.826 18.08 C23.6547 16.8747 24.069 15.255 24.069 13.221 L24.069 10.848 C24.069 9.03999 23.6923 7.64633 22.939 6.667 C22.1857 5.68766 21.1687 5.00966 19.888 4.633 C18.6827 4.25633 17.402 4.068 16.046 4.068 C12.656 4.068 10.4337 5.00966 9.379 6.89299 C8.32434 8.701 7.797 11.413 7.797 15.029 L7.797 19.775 L1.356 19.775 L1.356 14.351 C1.356 11.5637 1.73267 9.11533 2.486 7.006 C3.23933 4.82133 4.67067 3.12633 6.78 1.92099 C8.88933 0.64033 11.978 0 16.046 0 C20.34 0 23.5417 0.489666 25.651 1.469 C27.8357 2.44833 29.267 3.842 29.945 5.65 C30.6983 7.458 31.075 9.605 31.075 12.091 L31.075 57.065 L24.182 57.065 L24.069 50.059 C23.165 52.6203 21.5453 54.579 19.21 55.935 C16.8747 57.2157 14.351 57.856 11.639 57.856 Z M14.238 53.11 C17.628 53.11 20.0763 51.9047 21.583 49.494 C23.165 47.0833 23.956 43.8817 23.956 39.889 L23.956 22.035 C23.2027 23.2403 21.9597 24.3327 20.227 25.312 C18.4943 26.2913 16.724 27.2707 14.916 28.25 C12.3547 29.7567 10.3583 31.3387 8.927 32.996 C7.571 34.578 6.893 36.8003 6.893 39.663 L6.893 44.07 C6.893 46.782 7.26967 48.7783 8.023 50.059 C8.77633 51.3397 9.718 52.1683 10.848 52.545 C11.978 52.9217 13.108 53.11 14.238 53.11 Z'/></g></g><g class='nl2-x' style='--sx:-134px'><g class='nl2-y' style='--d:2.2s'><path transform='translate(255.674 136.065)' d='M13.108 55.935 L0 0 L7.232 0 L17.741 47.912 L17.515 47.912 L27.346 0 L34.013 0 L21.357 55.935 L13.108 55.935 Z'/></g></g><g class='nl2-x' style='--sx:-134px'><g class='nl2-y' style='--d:2.25s'><path transform='translate(296.161 135.161)' d='M15.368 57.63 C11.9027 57.63 9.00233 57.178 6.667 56.274 C4.407 55.2947 2.712 53.5997 1.582 51.189 C0.527334 48.7783 0 45.4637 0 41.245 L0 15.142 C0 9.718 1.16766 5.83833 3.503 3.503 C5.91366 1.16767 9.86867 0 15.368 0 C20.8673 0 24.7847 1.13 27.12 3.39 C29.5307 5.65 30.736 9.56733 30.736 15.142 L30.736 41.245 C30.736 45.4637 30.2087 48.7783 29.154 51.189 C28.0993 53.5243 26.442 55.1817 24.182 56.161 C21.922 57.1403 18.984 57.63 15.368 57.63 Z M15.368 53.223 C18.3813 53.223 20.5283 52.4697 21.809 50.963 C23.0897 49.4563 23.73 46.7067 23.73 42.714 L23.73 14.803 C23.73 11.1117 23.1273 8.475 21.922 6.893 C20.7167 5.23567 18.532 4.407 15.368 4.407 C12.43 4.407 10.283 5.198 8.92699 6.78 C7.64633 8.28667 7.006 10.961 7.006 14.803 L7.006 42.714 C7.006 46.6313 7.64633 49.381 8.92699 50.963 C10.283 52.4697 12.43 53.223 15.368 53.223 Z'/></g></g><g class='nl2-x' style='--sx:-134px'><g class='nl2-y' style='--d:2.3s'><path transform='translate(338.483 135.469)' d='M0 56.5308 L0 0.595814 L5.87601 0.595814 L6.66701 6.58482 C7.49567 4.47548 8.85167 2.96882 10.735 2.06482 C12.6183 1.16082 14.5017 0.595819 16.385 0.36982 C18.4943 -0.082181 20.5283 -0.119849 22.487 0.256817 L22.487 5.79382 C22.1857 5.71848 21.6583 5.64315 20.905 5.56781 C20.1517 5.49248 19.323 5.45482 18.419 5.45482 C17.5903 5.45482 16.7993 5.60548 16.046 5.90682 C13.4847 6.20815 11.3377 7.14982 9.605 8.73182 C7.87233 10.2385 7.006 12.3101 7.006 14.9468 L7.006 56.5308 L0 56.5308 Z'/></g></g><g class='nl2-x' style='--sx:-110px'><g class='nl2-y' style='--d:2.65s'><path transform='translate(437.218 120.358)' d='M0 71.642 L0 0 L6.89297 0 L6.89297 71.642 L0 71.642 Z'/></g></g><g class='nl2-x' style='--sx:-110px'><g class='nl2-y' style='--d:2.69s'><path transform='translate(456.652 121.375)' d='M0.565002 70.625 L0.565002 14.69 L7.45798 14.69 L7.45798 70.625 L0.565002 70.625 Z M4.06799 7.79699 C2.93799 7.79699 1.95864 7.42033 1.12997 6.667 C0.376641 5.83833 0 4.89667 0 3.842 C0 2.712 0.376641 1.808 1.12997 1.13 C1.95864 0.376665 2.93799 0 4.06799 0 C5.12266 0 6.06431 0.376665 6.89297 1.13 C7.72164 1.808 8.13599 2.712 8.13599 3.842 C8.13599 4.89667 7.72164 5.83833 6.89297 6.667 C6.06431 7.42033 5.12266 7.79699 4.06799 7.79699 Z'/></g></g><g class='nl2-x' style='--sx:-110px'><g class='nl2-y' style='--d:2.73s'><path transform='translate(472.811 136.065)' d='M13.108 55.935 L0 0 L7.23199 0 L17.741 47.912 L17.515 47.912 L27.346 0 L34.013 0 L21.357 55.935 L13.108 55.935 Z'/></g></g><g class='nl2-x' style='--sx:-110px'><g class='nl2-y' style='--d:2.77s'><path transform='translate(514.971 121.375)' d='M0.565002 70.625 L0.565002 14.69 L7.45798 14.69 L7.45798 70.625 L0.565002 70.625 Z M4.06799 7.79699 C2.93799 7.79699 1.95864 7.42033 1.12997 6.667 C0.376641 5.83833 0 4.89667 0 3.842 C0 2.712 0.376641 1.808 1.12997 1.13 C1.95864 0.376665 2.93799 0 4.06799 0 C5.12266 0 6.06431 0.376665 6.89297 1.13 C7.72164 1.808 8.13599 2.712 8.13599 3.842 C8.13599 4.89667 7.72164 5.83833 6.89297 6.667 C6.06431 7.42033 5.12266 7.79699 4.06799 7.79699 Z'/></g></g><g class='nl2-x' style='--sx:-110px'><g class='nl2-y' style='--d:2.81s'><path transform='translate(534.18 135.048)' d='M15.82 57.969 C12.0533 57.969 9.00233 57.5547 6.66699 56.726 C4.33166 55.822 2.63667 54.2023 1.582 51.867 C0.527334 49.5317 0 46.1417 0 41.697 L0 13.786 C0 8.51266 1.16766 4.89667 3.50299 2.938 C5.91366 0.979334 9.86868 0 15.368 0 C20.7167 0 24.5587 0.979334 26.894 2.938 C29.3047 4.89667 30.51 8.51266 30.51 13.786 L30.51 28.25 L7.00601 28.25 L7.00601 44.07 C7.00601 47.686 7.57102 50.2097 8.70102 51.641 C9.83102 52.997 12.1287 53.675 15.594 53.675 C18.758 53.675 20.8673 52.997 21.922 51.641 C22.9767 50.285 23.504 47.7613 23.504 44.07 L23.504 36.838 L30.51 36.838 L30.51 41.584 C30.51 45.9533 29.9827 49.3433 28.928 51.754 C27.8733 54.0893 26.2537 55.709 24.069 56.613 C21.9597 57.517 19.21 57.969 15.82 57.969 Z M7.00601 24.634 L23.504 24.634 L23.504 13.56 C23.504 10.396 22.9767 8.09833 21.922 6.667 C20.8673 5.23566 18.6827 4.52 15.368 4.52 C12.0533 4.52 9.83102 5.23566 8.70102 6.667 C7.57102 8.09833 7.00601 10.396 7.00601 13.56 L7.00601 24.634 Z'/></g></g><g class='nl2-x' style='--sx:-110px'><g class='nl2-y' style='--d:2.85s'><path transform='translate(575.841 135.469)' d='M0 56.5308 L0 0.595814 L5.87598 0.595814 L6.66699 6.58482 C7.49566 4.47548 8.85165 2.96882 10.735 2.06482 C12.6183 1.16082 14.5016 0.595819 16.385 0.36982 C18.4943 -0.082181 20.5283 -0.119849 22.487 0.256817 L22.487 5.79382 C22.1857 5.71848 21.6583 5.64315 20.905 5.56781 C20.1517 5.49248 19.323 5.45482 18.419 5.45482 C17.5903 5.45482 16.7993 5.60548 16.046 5.90682 C13.4847 6.20815 11.3376 7.14982 9.60498 8.73182 C7.87231 10.2385 7.00598 12.3101 7.00598 14.9468 L7.00598 56.5308 L0 56.5308 Z'/></g></g><g class='nl2-full'><path transform='translate(176.243 125.217)' d='M15.187 66.783 L15.187 5.085 L0 5.085 L0 0 L37.719 0 L37.719 5.085 L22.306 5.085 L22.306 66.783 L15.187 66.783 Z'/><path transform='translate(390.181 124.313)' d='M16.724 69.043 C13.4847 69.043 10.622 68.6663 8.136 67.913 C5.65 67.1597 3.65367 65.6153 2.147 63.28 C0.71567 60.8693 0 57.2533 0 52.432 L0 14.803 C0 10.5843 0.71567 7.42033 2.147 5.311 C3.65367 3.20166 5.68768 1.808 8.24901 1.13 C10.8103 0.376665 13.7107 0 16.95 0 C20.1893 0 23.052 0.376665 25.538 1.13 C28.0993 1.88333 30.0957 3.31467 31.527 5.424 C33.0337 7.53334 33.787 10.6597 33.787 14.803 L33.787 52.319 C33.787 57.2157 33.0337 60.8693 31.527 63.28 C30.0957 65.6153 28.0993 67.1597 25.538 67.913 C23.052 68.6663 20.114 69.043 16.724 69.043 Z M16.837 64.636 C18.7957 64.636 20.4907 64.41 21.922 63.958 C23.4287 63.4307 24.5963 62.4513 25.425 61.02 C26.2537 59.5133 26.668 57.291 26.668 54.353 L26.668 14.803 C26.668 11.865 26.2537 9.68033 25.425 8.249 C24.5963 6.74234 23.4287 5.763 21.922 5.311 C20.4153 4.78367 18.7203 4.52 16.837 4.52 C14.8783 4.52 13.1457 4.78367 11.639 5.311 C10.2077 5.763 9.07768 6.74234 8.24901 8.249 C7.42034 9.68033 7.006 11.865 7.006 14.803 L7.006 54.353 C7.006 57.291 7.42034 59.5133 8.24901 61.02 C9.07768 62.4513 10.2077 63.4307 11.639 63.958 C13.1457 64.41 14.8783 64.636 16.837 64.636 Z'/></g></svg>\n  </a>\n  <nav class=\"site-nav\" aria-label=\"Main\">\n    <a href=\"{{work}}\">Work</a>\n    <a href=\"{{about}}\"{{aboutCurrent}}>AbouTavor</a>\n    <div class=\"site-nav__contact\">\n      <button type=\"button\" class=\"site-nav__btn\" id=\"site-contact-btn\" aria-expanded=\"false\" aria-controls=\"site-contact-bubble\" aria-haspopup=\"dialog\">ContacTavor</button>\n      <div class=\"site-bubble\" id=\"site-contact-bubble\" role=\"dialog\" aria-label=\"Contact\" aria-hidden=\"true\">\n        <h2>What'ya waiting for?</h2>\n        <ul>\n          <li><a href=\"mailto:tavoration@gmail.com\" aria-label=\"Email\"><svg class=\"ic ic--mail\" width=\"28\" height=\"22\" viewBox=\"0 0 28 22\" aria-hidden=\"true\"><path d=\"M12.3842 11.2111C12.84 11.5905 13.4109 11.7978 14 11.7978C14.5891 11.7978 15.16 11.5905 15.6158 11.2111L26.7956 1.87302C26.3229 1.28967 25.7296 0.819409 25.0578 0.495682C24.3861 0.171954 23.6525 0.00271438 22.9091 0L5.09091 0C4.34754 0.00271438 3.6139 0.171954 2.94216 0.495682C2.27042 0.819409 1.67709 1.28967 1.20437 1.87302L12.3842 11.2111Z\"/><path d=\"M17.2315 13.2116C16.3196 13.9697 15.1779 14.3838 14 14.3838C12.8221 14.3838 11.6804 13.9697 10.7685 13.2116L0.0882509 4.29079C0.0335775 4.58285 0.00404876 4.8792 0 5.17647L0 16.8235C0.00143856 18.196 0.538263 19.5118 1.49268 20.4822C2.4471 21.4527 3.74116 21.9985 5.09091 22L22.9091 22C24.2588 21.9985 25.5529 21.4527 26.5073 20.4822C27.4617 19.5118 27.9986 18.196 28 16.8235L28 5.17647C27.996 4.8792 27.9664 4.58285 27.9117 4.29079L17.2315 13.2116Z\"/></svg></a></li>\n          <li><a href=\"https://www.linkedin.com/in/tavorolivier/\" aria-label=\"LinkedIn\"><svg class=\"ic ic--in\" width=\"25\" height=\"25\" viewBox=\"0 0 25 25\" aria-hidden=\"true\"><path fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M1.37294 1.37294C0 2.74587 0 4.95558 0 9.375L0 15.625C0 20.0444 0 22.2541 1.37294 23.6271C2.74587 25 4.95558 25 9.375 25L15.625 25C20.0444 25 22.2541 25 23.6271 23.6271C25 22.2541 25 20.0444 25 15.625L25 9.375C25 4.95558 25 2.74587 23.6271 1.37294C22.2541 0 20.0444 0 15.625 0L9.375 0C4.95558 0 2.74587 0 1.37294 1.37294ZM6.23975 7.83149C5.21041 7.83149 4.375 6.98753 4.375 5.947C4.375 4.90646 5.21041 4.0625 6.23975 4.0625C7.2691 4.0625 8.10451 4.90646 8.10451 5.947C8.10451 6.98753 7.27016 7.83149 6.23975 7.83149ZM4.64139 20.9375L4.64139 9.18611L7.83811 9.18611L7.83811 20.9375L4.64139 20.9375ZM17.4283 20.9375L20.625 20.9375L20.625 13.7168C20.625 8.10498 14.6546 8.30903 13.166 11.0717L13.166 9.18611L9.96926 9.18611L9.96926 20.9375L13.166 20.9375L13.166 14.9507C13.166 11.6251 17.4283 11.3526 17.4283 14.9507L17.4283 20.9375Z\"/></svg></a></li>\n          <li><a href=\"{{cv}}\" download=\"Tavor-Olivier-CV.pdf\" aria-label=\"CV\"><svg class=\"ic ic--cv\" width=\"25\" height=\"25\" viewBox=\"0 0 25 25\" aria-hidden=\"true\"><path d=\"M22 0C23.6569 5.96046e-08 25 1.34315 25 3L25 22C25 23.6569 23.6569 25 22 25L3 25C1.34315 25 0 23.6569 0 22L0 3C5.96046e-08 1.34315 1.34315 0 3 0L22 0ZM5.60156 19.2236C5.09696 19.2236 4.6875 19.6429 4.6875 20.1592C4.68768 20.6753 5.09707 21.0938 5.60156 21.0938L20.1797 21.0938C20.6842 21.0938 21.0936 20.6754 21.0938 20.1592C21.0938 19.6429 20.6843 19.2236 20.1797 19.2236L5.60156 19.2236ZM5.60156 15.4844C5.09706 15.4844 4.68765 15.9028 4.6875 16.4189C4.6875 16.9353 5.09696 17.3545 5.60156 17.3545L20.1797 17.3545C20.6843 17.3545 21.0938 16.9353 21.0938 16.4189C21.0936 15.9028 20.6842 15.4844 20.1797 15.4844L5.60156 15.4844ZM9.56055 4.6875C7.31638 4.68755 5.4903 6.5562 5.49023 8.85254C5.49028 11.1488 7.31639 13.0166 9.56055 13.0166C10.4611 13.0166 11.2701 12.7131 11.9004 12.1387C12.0239 12.0261 12.1413 11.9028 12.249 11.7715C12.5732 11.3759 12.5231 10.7859 12.1367 10.4541C11.7501 10.1222 11.1729 10.1737 10.8486 10.5693C10.7978 10.6314 10.743 10.6898 10.6855 10.7422C10.391 11.0106 10.0123 11.1475 9.56055 11.1475C8.32411 11.1474 7.31844 10.1177 7.31836 8.85254C7.31836 7.58728 8.324 6.55767 9.56055 6.55762C10.0101 6.55762 10.444 6.69318 10.8145 6.94922C11.2326 7.23798 11.8007 7.12493 12.083 6.69727C12.3651 6.26943 12.2549 5.68832 11.8369 5.39941C11.1633 4.9338 10.376 4.6875 9.56055 4.6875ZM15.752 5.31641C15.5865 4.82859 15.0654 4.57002 14.5889 4.73926C14.1122 4.9086 13.86 5.44179 14.0254 5.92969L16.1836 12.292C16.1843 12.294 16.1848 12.2959 16.1855 12.2979C16.3351 12.7286 16.7344 13.0165 17.1807 13.0166C17.183 13.0166 17.1861 13.0167 17.1885 13.0166C17.6375 13.0133 18.0361 12.7191 18.1807 12.2842C18.1813 12.2822 18.182 12.2802 18.1826 12.2783L20.2441 5.92969C20.4032 5.43967 20.1439 4.90981 19.665 4.74707C19.1861 4.58423 18.6688 4.8499 18.5098 5.33984L17.165 9.48242L15.752 5.31641Z\"/></svg></a></li>\n        </ul>\n      </div>\n    </div>\n  </nav>\n</header>";

  function build(current,root){
    var onHome=current==='home';
    var html=TEMPLATE
      .replace('{{home}}',root||'./')
      .replace('{{work}}',onHome?'#work':root+'#work')
      .replace('{{about}}',root+'about/')
      .replace('{{aboutCurrent}}',current==='about'?' aria-current="page"':'')
      .replace('{{cv}}',root+'shared/cv/Tavor-Olivier-CV.pdf');
    var isCase=current!=='home'&&current!=='about';
    if(isCase)html=html.replace(/<a href="[^"]*">Work<\/a>\s*/,'');
    var t=document.createElement('template');
    t.innerHTML=html;
    var el=t.content.firstElementChild;
    if(isCase)el.classList.add('site-header--case');
    return el;
  }

  /* Case-study pages: the header takes the page's own colors (text color and background, from <body>),
     so it blends into dark and light pages alike. */
  function themeFromPage(header){
    var cs=getComputedStyle(document.body),bg=cs.backgroundColor,m=bg.match(/[\d.]+/g);
    if(!m||(m.length>3&&+m[3]===0)){m=(getComputedStyle(document.documentElement).backgroundColor.match(/[\d.]+/g))||['15','15','26']}
    header.style.setProperty('--sh-bg-rgb',(+m[0])+','+(+m[1])+','+(+m[2]));
    header.style.setProperty('--sh-fg',cs.color);
    /* light page (e.g. WellCheck): the pill gets a light glass, or it would match the page and disappear */
    header.classList.toggle('site-header--light',(0.299*(+m[0])+0.587*(+m[1])+0.114*(+m[2]))>140);
  }

  function initBubble(header){
    var btn=header.querySelector('#site-contact-btn'),box=header.querySelector('#site-contact-bubble');
    if(!btn||!box)return;
    function place(){
      var hr=header.getBoundingClientRect(),r=btn.getBoundingClientRect();
      var vw=document.documentElement.clientWidth,edge=12,w=box.offsetWidth;
      var cx=r.left-hr.left+r.width/2;
      /* the open tab is scaled up (--sh-grow); the bubble points at the bottom of the grown tab */
      var grow=parseFloat(getComputedStyle(header).getPropertyValue('--sh-grow'))||1;
      var bottom=r.top+r.height/2+btn.offsetHeight*grow/2;
      var left=Math.max(edge-hr.left,Math.min(cx-w/2,hr.width-w));/* centred under the tab, but never past the pill's right edge */
      box.style.left=left+'px';
      box.style.top=(hr.height+10)+'px';
      box.style.setProperty('--ax',Math.max(40,Math.min(w-40,cx-left))+'px');
    }
    function setOpen(o,focus){
      if(o)place();
      box.classList.toggle('is-open',o);
      box.setAttribute('aria-hidden',o?'false':'true');
      btn.setAttribute('aria-expanded',o?'true':'false');
      if(!o&&focus)btn.focus();
    }
    btn.addEventListener('click',function(e){e.stopPropagation();setOpen(!box.classList.contains('is-open'));});
    document.addEventListener('click',function(e){if(box.classList.contains('is-open')&&!box.contains(e.target)&&e.target!==btn)setOpen(false);});
    document.addEventListener('keydown',function(e){if(e.key==='Escape'&&box.classList.contains('is-open'))setOpen(false,true);});
    window.addEventListener('resize',function(){if(box.classList.contains('is-open'))place();});
  }

  /* Logo: the TO monogram + "Tavor Olivier", one inline svg drawn as outlines (no font). The animation plays once on load
     (class anim); with reduced motion the logo simply stays in its resting state. On the home page a click replays it;
     on other pages the logo leads home.
     The T, the bar and the O are one path (.nl2-mono), so their joins have no seam: separate shapes that share an edge
     paint it twice and show a step. While the O slides back (3.35-4.0s) that path is rebuilt each frame, timed from the
     letters' own CSS animation so both move together. */
  /* the monogram is drawn as one line, so its weight is one number. LOGO_W: 7.5 is the first design (2px on screen). */
  var LOGO_W=6,LOGO_O=[85.263,3.75, 97.687,3.75,107.215,13.383,107.215,25.7, 107.215,38.876, 107.215,63.605,106.543,70.542,105.199,75.169, 103.897,79.617,102.075,82.599,99.732,84.116, 97.476,85.539,94.808,86.25,91.727,86.25, 88.733,86.25,86.085,85.539,83.785,84.116, 81.529,82.599,79.729,79.617,78.384,75.169, 77.083,70.542,76.432,63.648,76.432,54.487, 76.432,23.485];
  function ly(y){return +(LOGO_W/2+(y-3.75)*(90-LOGO_W)/82.5).toFixed(3)}   /* top and bottom edges stay put at every weight */
  /* the T's bar running on into the O, with the O moved x units right of its resting place */
  function barAndO(x){
    var p=LOGO_O.map(function(v,k){return k%2?ly(v):+(v+x).toFixed(3)}),n=0;
    function take(c){var a=p.slice(n,n+c);n+=c;return a.join(' ')}
    return 'M'+LOGO_W/2+' '+ly(3.75)+' L'+take(2)+' C'+take(6)+' L'+take(2)+' C'+take(6)+' C'+take(6)+' C'+take(6)+' C'+take(6)+' C'+take(6)+' C'+take(6)+' L'+take(2);
  }
  function stemPath(){return 'M43.952 '+ly(3.75)+' V'+ly(86.25)}
  function monoPath(x){return barAndO(x)+' '+stemPath()}
  /* CSS ease-in-out, cubic-bezier(.42,0,.58,1) */
  function easeInOut(p){
    var lo=0,hi=1,t=p;
    for(var k=0;k<24;k++){t=(lo+hi)/2;var x=3*.42*t*(1-t)*(1-t)+3*.58*t*t*(1-t)+t*t*t;if(x<p)lo=t;else hi=t}
    return 3*t*t*(1-t)+t*t*t;
  }
  function initLogo(header,onHome){
    var logo=header.querySelector('#site-logo');
    if(!logo)return;
    var mono=logo.querySelector('.nl2-mono path'),clock=logo.querySelector('.nl2-x'),rest,raf=0;
    function weight(w){
      LOGO_W=w;logo.style.setProperty('--lw',w);rest=monoPath(0);
      if(mono)mono.setAttribute('d',rest);
      logo.querySelector('.nl2-stem path').setAttribute('d',stemPath());
      logo.querySelector('.nl2-line').setAttribute('transform','translate(25 102)');
      logo.querySelector('.nl2-line path').setAttribute('d',barAndO(180));
    }
    /* a step lighter on phones, where the logo is also smaller (header.css) */
    var phone=window.matchMedia('(max-width:720px)');
    function fit(){weight(phone.matches?5:6)}
    fit();phone.addEventListener('change',fit);
    var still=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    function follow(){
      var t0=performance.now(),seen=false;cancelAnimationFrame(raf);
      /* time since the start, read from the letters' slide animation; once it has finished it drops out of getAnimations */
      function elapsed(){
        var a=clock&&clock.getAnimations&&clock.getAnimations().filter(function(x){return x.animationName==='nl2Slide'})[0];
        if(a&&a.currentTime!=null){seen=true;return a.currentTime}
        return seen?1e9:performance.now()-t0;
      }
      (function frame(){
        var t=elapsed(),p=Math.min(Math.max((t-3350)/650,0),1);
        mono.setAttribute('d',p<1?monoPath(180*(1-easeInOut(p))):rest);
        if(p<1)raf=requestAnimationFrame(frame);
      })();
    }
    function play(){logo.classList.remove('anim');void logo.offsetWidth;logo.classList.add('anim');if(mono)follow();}
    if(onHome)logo.addEventListener('click',function(e){e.preventDefault();if(!still)play();});
    if(!still)play();
  }

  /* From a home page card into its case study: the screen in the card grows into the first screen of the case (view transition).
     teaser.js marks that click; every other move between pages stays a plain one. Browsers without the feature just open the page. */
  window.addEventListener('pageswap',function(e){if(e.viewTransition&&!document.documentElement.hasAttribute('data-zoom'))e.viewTransition.skipTransition()});
  try{
    if(sessionStorage.getItem('case-zoom')){
      sessionStorage.removeItem('case-zoom');
      if(window.CSSViewTransitionRule){var hold=document.createElement('link');hold.rel='expect';hold.href='#case-ready';hold.setAttribute('blocking','render');document.head.appendChild(hold)}   /* first paint waits for the hero, on this visit only */
    }
  }catch(e){}

  customElements.define('site-header',class extends HTMLElement{
    connectedCallback(){
      var current=this.getAttribute('current')||'',root=this.getAttribute('root')||'';
      var header=build(current,root);
      this.replaceWith(header);
      initBubble(header);
      initLogo(header,current==='home');
      if(header.classList.contains('site-header--case')){themeFromPage(header)}
      else{header.classList.add('site-header--dark-scroll')}
      /* every page: is-scrolled switches the glass once the page moves */
      var mark=function(){header.classList.toggle('is-scrolled',window.scrollY>4)};
      window.addEventListener('scroll',mark,{passive:true});window.addEventListener('pageshow',mark);mark();
    }
  });
})();
