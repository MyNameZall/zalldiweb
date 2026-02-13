function scrollToSection() {
	document.getElementById('about').scrollIntoView({
		behavior: 'smooth'
	});
}
function scrollToSection() {
	document.getElementById('about').scrollIntoView({
		behavior: 'smooth'
	});
}

const observer = new IntersectionObserver(
	(entries) => {
		entries.forEach((entry) => {
			if (entry.isIntersecting) {
				entry.target.classList.add('show');
			}
		});
	},
	{
		threshold: 0.2
	}
);

document.querySelectorAll('.animate').forEach((el) => {
	observer.observe(el);
});
const texts = ['Web Developer', 'Frontend & Backend Enthusiast', 'PHP & JavaScript Coder', 'Blockchain Explorer'];

let count = 0;
let index = 0;
let currentText = '';
let letter = '';

(function type() {
	if (count === texts.length) {
		count = 0;
	}

	currentText = texts[count];
	letter = currentText.slice(0, ++index);

	document.getElementById('typing-text').textContent = letter;

	if (letter.length === currentText.length) {
		setTimeout(() => {
			index = 0;
			count++;
		}, 1500);
	}

	setTimeout(type, 100);
})();
window.addEventListener('load', () => {
	const loading = document.getElementById('loading');

	setTimeout(() => {
		loading.style.opacity = '0';
		loading.style.pointerEvents = 'none';

		setTimeout(() => {
			loading.style.display = 'none';
		}, 500);
	}, 1500);
});
const textObserver = new IntersectionObserver(
	(entries) => {
		entries.forEach((entry, i) => {
			if (entry.isIntersecting) {
				setTimeout(() => {
					entry.target.classList.add('show-text');
				}, i * 120);
			}
		});
	},
	{
		threshold: 0.2
	}
);

document.querySelectorAll('.text-animate').forEach((text) => {
	textObserver.observe(text);
});
