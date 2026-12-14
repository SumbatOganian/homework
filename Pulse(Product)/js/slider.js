const slider_buttons = document.querySelectorAll(".slider_button");

slider_buttons.forEach((button, index) => {
	const button_number = button.querySelector(".slider__number");

	if (button.classList.contains("active__btn")) {
		button_number.textContent = "3";
	}

	button.addEventListener("click", () => {
		const slideId = button.dataset.slide;

		if (!button.classList.contains("active__btn")) {
			const active_btn = document.querySelector(".slider_button.active__btn");
			const active_btn_number = active_btn.querySelector(".slider__number");

			active_btn.classList.remove("active__btn");
			active_btn_number.textContent = "";

			button.classList.add("active__btn");
			button_number.textContent = index + 1;
			
			const active_slide = document.querySelector('.slider__slide.active');
			const next_slide = document.getElementById(slideId);
			next_slide.classList.add('active');
			next_slide.classList.add('slider_enter');
			active_slide.classList.remove('active');
		} else {
		}
	});
});
