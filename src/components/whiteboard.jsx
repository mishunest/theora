import { getStroke } from "perfect-freehand";

import { useSignal } from "@preact/signals";
import { useSignalRef } from "@preact/signals/utils";

import { useEffect } from "preact/hooks";

import "./styles/whiteboard.css";


// Helper Functions (From perfect-freehand)
function getSvgPathFromStroke(stroke) {
  if (!stroke.length) return '';

  const d = stroke.reduce(
    (acc, [x0, y0], i, arr) => {
      const [x1, y1] = arr[(i + 1) % arr.length];
      acc.push(x0, y0, (x0 + x1) / 2, (y0 + y1) / 2);
      return acc;
    },
    ['M', ...stroke[0], 'Q']
  );

  d.push('Z');
  return d.join(' ');
}

function getPointerPosition(e, canvas) {
  const rect = canvas.getBoundingClientRect();

  return {
    x: e.clientX - rect.left,
    y: e.clientY - rect.top,
  };
}

// This is a headless component which means you can use this component
// in your own preact app too, with some tweaks

const Whiteboard = () => {
	const ctx = useSignalRef(null);
	const canvas = useSignalRef(null);
	const start = useSignal(false);
	const strokes = useSignal([]);
	const points = useSignal([]);
	const options = useSignal({
		size: 5,
		thinning: 0.5,
		smoothing: 1,
		streamline: 0.5,
	});

	useEffect(() => {
		canvas.value = document.getElementById("canvas");
		ctx.value = canvas.value.getContext("2d");

		const resize = (e) => {
			const DPR = window.devicePixelRatio || 1;
			const rect = canvas.value.getBoundingClientRect();

			canvas.value.width = rect.width * DPR;
			canvas.value.height = rect.height * DPR;

			ctx.value.setTransform(DPR, 0, 0, DPR, 0, 0);
		};

		resize();

		window.addEventListener("resize", resize);

		return () => {
			// Clean Up
			points.value = [];
			start.value = false;
			canvas.value = null;
			ctx.value = null;
			strokes.value = null;

			window.removeEventListener('event', resize);
		}
	}, []);

	const emit = () => {
		const outlinePoints = getStroke(points.value, options.value);
		const pathData = getSvgPathFromStroke(outlinePoints);
		const myPath = new Path2D(pathData);

		ctx.value.fillStyle = '#000000';
		ctx.value.fill(myPath); // Important: use fill(), not stroke()
	};

	const handlePointerDown = (e) => {
		const { x, y } = getPointerPosition(e, canvas.value);

		start.value = true;

		points.value = [...points.value, [x, y, e.pressure]];
	};

	const handlePointerMove = (e) => {
		if(!start.value) return;

		const { x, y } = getPointerPosition(e, canvas.value);
		points.value = [...points.value, [x, y, e.pressure]];

		emit();
	};

	const handlePointerUp = () => {
		if(!start.value) return;

		emit();

		points.value = [];
		start.value = false;
	};

	return (
		<div className="whiteboard">
			<canvas id="canvas" onPointerDown={handlePointerDown} onPointerMove={handlePointerMove} onPointerUp={handlePointerUp}></canvas>
		</div>
	);
};

export default Whiteboard;