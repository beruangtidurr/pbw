//nomor 5
function checkMin8Char(event) {
	const inputField = event.target;
	const checkIcon = inputField.nextElementSibling;
	if (inputField.value.length >= 8) {
		checkIcon.classList.remove('hidden');
	} else {
		checkIcon.classList.add('hidden');
	}
}
//nomor 6
function initDoB(day_el, month_el, year_el) {
	const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

	for (let i = 1; i < 32; i++) {
		const option = document.createElement('option');
		option.value = i;
		option.textContent = i;
		day_el.appendChild(option)
	}

	months.forEach((months, index) => {
		const option = document.createElement('option');
		option.value = index + 1;
		option.textContent = months;
		month_el.appendChild(option)
	})

	const thisYear = new Date().getFullYear();
	for (let i = 0; i < 10; i++) {
		const year = thisYear - i;
		const option = document.createElement('option');
		option.value = year;
		option.textContent = year
		year_el.appendChild(option)
	}
}

//nomor 9
function validation(event) {
	const form = document.getElementById('register_form');
	const hobbyCheckboxes = document.querySelectorAll('input[name="hobby"]:checked');

	const formData = {
		username: form.elements['username'].value,
		password: form.elements['password'].value,
		day: form.elements['day'].value,
		month: form.elements['month'].value,
		year: form.elements['year'].value,
		hobby: Array.from(hobbyCheckboxes).map(cb => cb.value)
	};

	currentRegistration = new RegisterData(formData);

	if (currentRegistration.isValid()) {
		const confirmationContainer = document.getElementById('confirmation_container');
		confirmationContainer.classList.remove('hidden');

		document.querySelector('input[name="usernameconf"]').value = currentRegistration.username;
		document.querySelector('input[name="dobconf"]').value = currentRegistration.dob;
		document.querySelector('input[name="hobbyconf"]').value = currentRegistration.hobby.join(', ');
	} else {
		currentRegistration = null;
		alert('Invalid inputs');
	}
}


//nomor 11
function submit(event) {
	event.preventDefault();

	if (currentRegistration) {
		console.log(currentRegistration.showAll());

		if (confirm('Are you sure?')) {
			document.getElementById('register_form').submit();
		}
	}
}

(function () {
	window.addEventListener('DOMContentLoaded', () => {
		//nomor 3: mouse hover
		const gantiWarna = document.querySelector('h1');

		gantiWarna.addEventListener('mouseover', function () {
			gantiWarna.style.color = 'blue'
		})

		gantiWarna.addEventListener('mouseout', function () {
			gantiWarna.style.color = 'black'
		})

		// Check USN dan PASS
		const usn = document.querySelector('input[name="username"]');
		const pass = document.querySelector('input[name="password"]');

		usn.addEventListener('keyup', checkMin8Char)
		pass.addEventListener('keyup', checkMin8Char)
		//nomor6: dob
		const day = document.querySelector('select[name="day"]');
		const month = document.querySelector('select[name="month"]');
		const year = document.querySelector('select[name="year"]');

		initDoB(day, month, year);
		//event listener check input, button, submit

		const checkButton = document.querySelector('input[name="check"]');
		checkButton.addEventListener('click', validation);

		const registerForm = document.getElementById('register_form');
		registerForm.addEventListener('submit', submit);

		const formContainer = document.getElementById('form_container');
		formContainer.addEventListener('input', () => {
			document.getElementById('confirmation_container').classList.add('hidden');
			currentRegistration = null;
		});
	})


})();

