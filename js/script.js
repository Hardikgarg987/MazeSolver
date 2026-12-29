"use strict";

function init_css_properties_before()
{
    const compact = window.innerWidth < 760 || window.innerHeight < 485;
    document.body.classList.toggle("compact", compact);
    const panel = document.querySelector("#menu");
    const board = document.querySelector("#visualizer");
    panel.style.width = compact ? "100%" : menu_width + "px";
    board.style.left = compact ? "0" : menu_width + "px";
    board.style.top = compact ? panel.offsetHeight + "px" : "0";
    board.style.right = "0";
    board.style.bottom = "0";
    board.style.height = "auto";
}

function init_css_properties_after()
{
	document.querySelector("#grid").style.width = (cell_size * grid_size_x).toString(10) + "px";
	document.querySelector("#grid").style.height = (cell_size * grid_size_y).toString(10) + "px";
}

window.onload = function()
{
	init_css_properties_before();
	generate_grid();
	init_css_properties_after();

	window.addEventListener('resize', () =>
	{
		clear();
	});

	visualizer_event_listeners();
	menu_event_listeners();

	document.querySelector("#hider").style.visibility= "hidden";
}
