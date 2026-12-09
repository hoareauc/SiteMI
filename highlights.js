(function () {
  var highlightsHTML = [
    '<section class="highlights-section" aria-label="Key program information">',
    '  <div class="site-container">',
    '    <div class="highlights-stack">',
    '      <article id="content1" class="highlight-box">',
    '        <div class="highlight-box__header">',
    '          <svg class="highlight-box__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">',
    '            <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>',
    '            <line x1="16" y1="2" x2="16" y2="6"></line>',
    '            <line x1="8" y1="2" x2="8" y2="6"></line>',
    '            <line x1="3" y1="10" x2="21" y2="10"></line>',
    '          </svg>',
    '          <h2 class="highlight-box__title">Calendar</h2>',
    '        </div>',
    '        <div class="highlight-box__columns">',
    '          <ul>',
    '            <li><strong>Registration:</strong> till end of June</li>',
    '            <li><strong>Visa:</strong> till end of July</li>',
    '            <li><strong>Arrival:</strong> till end of September</li>',
    '          </ul>',
    '          <ul>',
    '            <li><strong>Start of classes:</strong> mid-September</li>',
    '            <li><strong>End of classes:</strong> June</li>',
    '          </ul>',
    '        </div>',
    '      </article>',
    '',
    '      <article id="content2" class="highlight-box highlight-box--accent">',
    '        <div class="highlight-box__header">',
    '          <svg class="highlight-box__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">',
    '            <circle cx="12" cy="12" r="10"></circle>',
    '            <path d="M15 9.35a4 4 0 1 0 0 5.3"></path>',
    '            <line x1="7" y1="10.5" x2="13" y2="10.5"></line>',
    '            <line x1="7" y1="13.5" x2="13" y2="13.5"></line>',
    '          </svg>',
    '          <h2 class="highlight-box__title">Fees &amp; Scholarships</h2>',
    '        </div>',
    '        <ul>',
    '          <li><span class="highlight-box__fee-pill">3950 &euro; per year</span></li>',
    '          <li>Your employer or a sponsoring company can cover the registration fees.</li>',
    '          <li>Cnam MECA follows the French Ministry\'s tuition fee policies while offering opportunities for tuition fee exemptions, depending on each student\'s individual circumstances.</li><li>Admitted candidates may also benefit from CROUS student accommodation opportunities, subject to eligibility and availability, provided they have been admitted before March. </li>        <li>Cnam MECA reserves the right to preselect outstanding candidates from among those admitted by mid-December for nomination to the <a href="https://www.campusfrance.org/en/france-excellence-eiffel-scholarship-program">Eiffel Scholarship Program</a>. </li>    <li>For information about other scholarships and funding opportunities, we warmly invite candidates to consult the <a href="https://www.campusfrance.org/en">Campus France website</a>.</li>',
    '        </ul>',
    '      </article>',
    '',
    '      <article id="content3" class="highlight-box">',
    '        <div class="highlight-box__header">',
    '          <svg class="highlight-box__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">',
    '            <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>',
    '            <polyline points="22,6 12,13 2,6"></polyline>',
    '          </svg>',
    '          <h2 class="highlight-box__title">Contact</h2>',
    '        </div>',
    '        <div class="highlight-box__columns">',
    '          <ul>',
    '            <li><a href="mailto:international@lecnam.net?subject=[MASTER-MECHANICS]">Professor Jean-Fran&ccedil;ois De&uuml;</a></li>',
    '            <li><a href="mailto:international@lecnam.net?subject=[MASTER-MECHANICS]">Professor Christophe Hoareau</a></li>',
    '          </ul>',
    '          <ul>',
    '            <li><a href="mailto:international@lecnam.net?subject=[MASTER-MECHANICS]">international@lecnam.net</a></li>',
    '          </ul>',
    '        </div>',
    '      </article>',
    '    </div>',
    '  </div>',
    '</section>'
  ].join('\n');

  var mount = document.getElementById('highlights-root');
  if (mount) {
    mount.innerHTML = highlightsHTML;
  } else {
    document.write(highlightsHTML);
  }

  document.addEventListener('DOMContentLoaded', function () {
    var toggle = document.querySelector('.nav-toggle');
    var nav = document.getElementById('site-nav');
    if (toggle && nav) {
      toggle.addEventListener('click', function () {
        var expanded = toggle.getAttribute('aria-expanded') === 'true';
        toggle.setAttribute('aria-expanded', String(!expanded));
        nav.classList.toggle('is-open', !expanded);
      });
    }
  });
})();
