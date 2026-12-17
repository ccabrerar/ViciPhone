// Firefox 162 rechaza "a=fingerprint:SHA-256" (Asterisk 13 lo manda en mayusculas).
// Pasa el nombre del hash a minusculas antes de aplicar el SDP remoto.
(function () {
	var proto = window.RTCPeerConnection && window.RTCPeerConnection.prototype;
	if (!proto) return;
	var original = proto.setRemoteDescription;
	proto.setRemoteDescription = function (desc) {
		var args = Array.prototype.slice.call(arguments);
		if (desc && desc.sdp) {
			args[0] = { type: desc.type, sdp: desc.sdp.replace(/^a=fingerprint:\S+/gm, function (m) {
				return 'a=fingerprint:' + m.slice(14).toLowerCase();
			}) };
		}
		return original.apply(this, args);
	};
})();
