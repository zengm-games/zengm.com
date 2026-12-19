const base = require("../../base");

module.exports = class {
	data() {
		return {
			...base("js"),
			title: "Sharing League Files",
			parent: "customization",
		};
	}

	render({ gameName, sport, websitePlay }) {
		return `<p>If you want to share your league file with others, first you need to upload your file somewhere. You can use any file hosting service to do this. <a href="https://www.dropbox.com/">Dropbox</a> and <a href="https://github.com/">GitHub</a> are two popular free services that work great with ${gameName}. You can also use <a href="https://roster-vault.com/">Roster Vault</a> which is a website designed specifically for sharing ZenGM league files, with some nice related features.</p>
		<p>Roster Vault is also nice because it handles distribution - it gives you a link that you can share with people to use your file. If you use some other method of distributing your file, then these are the ways people can load it in to ${gameName}:</p>
<h2>Uploading a league file</h2>
<p>When <a href="${websitePlay}new_league">creating a league</a>, users can select "Upload league file" and manually upload your file.</p>
<figure><img src="/files/sharing-league-files-1.png" class="img-fluid"></figure>
<p>This is nice because it works with any file sharing/hosting service, or even if you manually email someone a file or something.</p>
<h2>Loading from a URL</h2>
<p>There is also an option to load by URL:</p>
<figure><img src="/files/sharing-league-files-2.png" class="img-fluid"></figure>
<p>This is a little tricky and won't work everywhere. It requires the server to set the <code>Access-Control-Allow-Origin: *</code> header, which not all file sharing sites do.</p>
<p>For Dropbox, you need a link starting with https://dl.dropbox.com/ - sometimes you can just replace the www in a Dropbox URL with dl and it works.</p>
<p>For GitHub, you need a link to the raw file starting with https://raw.githubusercontent.com/</p>
<h2>Loading a URL from a link</h2>
<p>Loading from a URL still requires users to copy/paste a URL into ${gameName} and click "Load". It would be nicer if that could happen automatically. And it can! Just paste your URL into this form and it will give you a link to share. When anyone clicks that link, it will automatically start loading the file at that URL.</p>
<div class="mb-3">
	<label class="form-label" for="league-file-url">League file URL</label>
	<input type="url" class="form-control" id="league-file-url" placeholder="https://" autocomplete="off" spellcheck="false">
	<div class="invalid-feedback">Enter a full URL, starting with https://</div>
</div>
<div class="mb-3" id="share-link-wrapper" hidden>
	<label class="form-label" for="share-link">Link to share</label>
	<div class="input-group">
		<input type="text" class="form-control" id="share-link" readonly>
		<button type="button" class="btn btn-primary" id="share-link-copy">Copy</button>
	</div>
</div>
<script>
{
	const fileUrlInput = document.getElementById("league-file-url");
	const shareLinkWrapper = document.getElementById("share-link-wrapper");
	const shareLinkInput = document.getElementById("share-link");
	const copyButton = document.getElementById("share-link-copy");

	const isValidUrl = string => {
		try {
			return ["http:", "https:"].includes(new URL(string).protocol);
		} catch {
			return false;
		}
	};

	const update = () => {
		const fileUrl = fileUrlInput.value.trim();
		const valid = isValidUrl(fileUrl);

		fileUrlInput.classList.toggle("is-invalid", fileUrl !== "" && !valid);
		shareLinkWrapper.hidden = !valid;
		shareLinkInput.value = valid
			? "${websitePlay}new_league#url=" + encodeURIComponent(fileUrl)
			: "";
		copyButton.textContent = "Copy";
	};

	fileUrlInput.addEventListener("input", update);

	// Browsers can restore the input's value on reload or back navigation
	window.addEventListener("pageshow", update);

	copyButton.addEventListener("click", async () => {
		shareLinkInput.select();
		try {
			await navigator.clipboard.writeText(shareLinkInput.value);
			copyButton.textContent = "Copied!";
		} catch {
			// Link is still selected, so it can be copied manually
			copyButton.textContent = "Press Ctrl/Cmd+C";
		}
	});
}
</script>`;
	}
};
