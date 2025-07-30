// regular dl2 component syntax
// autoimported via the importmap stuff or manually mounted with `mount("selector or array of els", DropdownController)`
export let DropdownController = function(cx) {
	this.hidden = true;

	cx.mount = () => {
		// cx.root points to the controller root
		console.log("hydrated!", cx.root.outerHTML);
	}

	// return a bunch of mount points as a Fragment
	// mount points have dl-ssr to figure out where to mount them, id matches "dl-ssr-id=..."
	// any children/components or other props will just get added onto or modify the element
	return <>
		<button dl-ssr={{ id: "dropdown" }} on:click={() => this.hidden = !this.hidden} />
		<div dl-ssr={{ id: "menu" }} class:hidden={use(this.hidden)}>
			<span>hydrated in content</span>
		</div>
	</>
}
