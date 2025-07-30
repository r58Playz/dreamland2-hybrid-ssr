export let CounterController = function(cx) {
	this.counter = 0;

	return <>
		<button dl-ssr={{ id: "count" }} on:click={() => this.counter++} />
		<div dl-ssr={{ id: "counter" }}>
			{use(this.counter)}
		</div>
	</>
}
