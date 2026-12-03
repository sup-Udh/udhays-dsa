const mainBox = [
	{
		type: "box",
		contents : [
			{type: "book"},
			{
				type: "box",
				contents : [
					{ type: " shirt"},
					{type: "box", contents: [
						{type: "book"},
						{type: "key"} // key
					]}
				]
			}
		]
	},
	{type: "book"},
	{type: "shirt"}

];

function lookForKey(box) {
	for (let item of box) {
		if (item.type === "box") {
			lookForKey(item.contents);
		}

		else if (item.type === "key") {
			console.log("found the key!")
			return true
		}
	}

	return false;

}

lookForKey(mainBox)