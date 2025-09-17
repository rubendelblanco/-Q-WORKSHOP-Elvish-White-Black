Hooks.once('diceSoNiceReady', (dice3d) => {
	dice3d.addSystem({id: "SELV02", name: "Q WORKSHOP Elvish White & Black"}, false);
	dice3d.addDicePreset({
		type: "d2",
		labels: "",
		modelFile: "modules/SELV02/2ELV02.glb",
		system: "SELV02"
	});
	dice3d.addDicePreset({
		type: "d4",
		labels: "",
		modelFile: "modules/SELV02/4ELV02.glb",
		system: "SELV02"
	});
	dice3d.addDicePreset({
		type: "d6",
		labels: "",
		modelFile: "modules/SELV02/6ELV02.glb",
		system: "SELV02"
	});
	dice3d.addDicePreset({
		type: "d8",
		labels: "",
		modelFile: "modules/SELV02/8ELV02.glb",
		system: "SELV02"
	});
	dice3d.addDicePreset({
		type: "d10",
		labels: "",
		modelFile: "modules/SELV02/10ELV02.glb",
		system: "SELV02"
	});
	dice3d.addDicePreset({
		type: "d100",
		labels: "",
		modelFile: "modules/SELV02/100ELV02.glb",
		system: "SELV02"
	});
	dice3d.addDicePreset({
		type: "d12",
		labels: "",
		modelFile: "modules/SELV02/12ELV02.glb",
		system: "SELV02"
	});
	dice3d.addDicePreset({
		type: "d20",
		labels: "",
		modelFile: "modules/SELV02/20ELV02.glb",
		system: "SELV02"
	});
});
