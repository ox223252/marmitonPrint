// ressources :
//
// https://developer.mozilla.org/fr/docs/Mozilla/Add-ons/WebExtensions/Your_first_WebExtension
//
(() => {
	//
	// Check and set a global guard variable.
	// If this content script is injected into the same page again,
	// it will do nothing next time.
	//
	if (window.hasRun) {
		return;
	}

	window.hasRun = true;

	let section = document.createElement ( "section" );

	let head = document.createElement ( "div" );
	section.appendChild ( head );
	head.style.display = "flex";
	head.style.height = "150px";
	head.style.alignItems = "center";
	head.style.justifyContent = "space-between";

	let divIngredients = document.createElement ( "div" );
	section.appendChild ( divIngredients );
	divIngredients.id = "ox223252_ingredients";
	divIngredients.style.display = "flex";
	divIngredients.style.flexWrap = "wrap";
	divIngredients.style.alignItems = "center";
	divIngredients.style.justifyContent = "space-between";

	let actions = document.createElement ( "ol" );
	section.appendChild ( actions );
	actions.style.fontSize = "20px";
	actions.style.listStyle = "decimal";
	actions.style.padding = "revert";

	let msg = document.createElement ( "p" );

	if ( !content )
	{
		return 1;
	}

	try
	{ // main picture
		let mainImg = document.querySelectorAll ( ".recipe-main-photos__bottom-img" )
			?.[ 0 ]
			?.cloneNode ( true );
		mainImg.style.width = "auto";
		mainImg.style.height = "150px";
		head.appendChild ( mainImg );
	}
	catch ( e )
	{
		msg.appendChild ( document.createTextNode ( "picture " + e ) );
	}

	try
	{ // title
		let text = document.querySelectorAll ( ".recipe-page-header__title" )
			?.[ 0 ]
			?.innerText;

		let middle = document.createElement ( "div" );
			middle.style.paddingLeft = "10px";
			middle.style.paddingRight = "10px";
			middle.style.marginBottom = "0";
			middle.style.display = "flex";
			middle.style.flexDirection = "column";
			middle.style.fontSize = "30px";

		let title = document.createElement ( "h1" );
			title.innerText = text;
		middle.appendChild ( title );

		let nb = document.querySelectorAll ( ".recipe-ingredients__servings-input" )
			?.[ 0 ]
			?.value;
		middle.appendChild ( document.createTextNode ( nb + " personnes" ) );

		head.appendChild ( middle );
	}
	catch ( e )
	{
		msg.appendChild ( document.createTextNode ( "title " + e ) );
	}

	try
	{ // ingredients
		[ ...document.querySelectorAll ( ".card-recipe-ingredient " )]
			?.map ( el=>{
				divIngredients.appendChild ( el.cloneNode ( true ) );
			})
	}
	catch ( e )
	{
		msg.appendChild ( document.createTextNode ( "ressources " + e ) );
	}

	try
	{ // actions
		[ ...document.querySelectorAll ( ".recipe-step" )]
			?.map ( step=>{
				let li = document.createElement ( "li" );
				actions.appendChild ( li );
				step = step.getElementsByTagName ( "p" )[ 0 ];
				li.appendChild ( document.createTextNode ( step.innerHTML ) );
			})
	}
	catch ( e )
	{
		msg.appendChild ( document.createTextNode ( "actions " + e ) );
	}

	try
	{ // Qr code
		let qr = document.createElement ( "img" );
		head.appendChild ( qr );
		qr.src = "https://api.qrserver.com/v1/create-qr-code/?size=150x150&data="+encodeURI ( window.location.origin+window.location.pathname );
	}
	catch ( e )
	{
		msg.appendChild ( document.createTextNode ( "qr " + e ) );
	}

	let els = []
	els.push ( ...section.getElementsByClassName ( "lazyload" ) );
	els.push ( ...section.getElementsByClassName ( "lazyloaded" ) );
	for ( el of els )
	{
		el.classList.remove ( "lazyload" );
		el.classList.remove ( "lazyloaded" );
		el.src = el.dataset.src;
	}

	section.appendChild ( msg );
	document.body.appendChild ( section );
})();


