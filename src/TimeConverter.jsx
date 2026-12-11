import { useState, useRef } from "react";
import { ToastContainer, toast} from "react-toastify";

function TimeConverter()
{
	const rTime = useRef();

	const [time, setTime] = useState("");
	const [source, setSource] = useState("hour");
	const [target, setTarget] = useState("hour");
	const [msg, setMsg] = useState("");

	const hTime = (event) => { setTime(event.target.value); }
	const hSource = (event) => { setSource(event.target.value); }
	const hTarget = (event) => { setTarget(event.target.value); }

	const convert = (event) => {
		event.preventDefault();

		if (time === "")
		{
			toast.error("time shud  not be empty", {autoClose:2000});
			rTime.current.focus();
			setMsg("");
			return;
		}

		let t = parseFloat(time);

		let res = 0.0;
		let ans = "";
		if (source === "hour")
		{
			if (target === "hour")
			{
				res = t;
				ans = t + " hours = " + res + " hours";
				setMsg(ans);
			}
			else if (target === "minute")
			{
				res = t * 60;
				ans = t + " hours = " + res + " minutes";
				setMsg(ans);
			}
			else if (target === "second")
			{
				res = t * 60 * 60;
				ans = t + " hours = " + res + " seconds";
				setMsg(ans);
			}
		}
		
	}

	return(
	<>
		<h1> Time Converter </h1>
		<ToastContainer/>
		<div className="fc">
			<form onSubmit={ convert }>
				<label> Time </label>
				<input type="number"
					step="0.01"
					placeholder="Enter Time"
					ref={ rTime}
					onChange = { hTime }
				/>
				<br/><br/>
				<label> Source </label>
				<select
					onChange = { hSource }
					>
					<option value="hour">hour</option>
					<option value="minute">minute</option>
					<option value="second">second</option>
				</select>
			<label> Target </label>
				<select
					onChange = { hTarget }
				>
					<option value="hour">hour</option>
					<option value="minute">minute</option>
					<option value="second">second</option>
				</select>
			<input type="submit"
				value="Convert"
				className="btn"
			/>
			</form>
		</div>
		<h2> { msg } </h2>
	</>
	);	
}

export default TimeConverter;


