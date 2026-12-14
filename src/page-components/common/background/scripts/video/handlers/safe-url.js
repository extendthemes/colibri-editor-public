const allowedProtocols = [ 'http:', 'https:' ];

const safeMediaUrl = function ( url ) {
	if ( ! url || typeof url !== 'string' ) {
		return '';
	}

	try {
		const resolved = new URL( String( url ), window.location.href );
		if ( allowedProtocols.indexOf( resolved.protocol ) === -1 ) {
			return '';
		}
		return resolved.href;
	} catch ( error ) {
		return '';
	}
};

export { safeMediaUrl };
