// nomor 8
class RegisterData {
	username;
	password;
	dob;
	hobby;

	constructor(data) {
		this.username = data.username;
		this.password = data.password;
		this.hobby = data.hobby || [];
		this.dob = this.initDate(data.day, data.month, data.year);
	}

	initDate(day, month, year) {
		return `${day}-${month}-${year}`;
	}

	isValid() {
		const isUsernameValid = this.username && this.username.length >= 8;
		const isPasswordValid = this.password && this.password.length >= 8;
		const isHobbyValid = this.hobby.length > 0;
		return isUsernameValid && isPasswordValid && isHobbyValid;
	}

	showAll() {
		const hobbyString = this.hobby.join(', ');
		return `Username: ${this.username}\nPassword: ${this.password}\nDate of Birth: ${this.dob}\nHobby: ${hobbyString}`;
	}
}
