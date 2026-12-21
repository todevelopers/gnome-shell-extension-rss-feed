/*
 * RSS Feed extension for GNOME Shell
 *
 * Copyright (C) 2015 - 2026
 *
 * This file is part of gnome-shell-extension-rss-feed.
 *
 * gnome-shell-extension-rss-feed is free software: you can redistribute it and/or modify
 * it under the terms of the GNU General Public License as published by
 * the Free Software Foundation, either version 3 of the License, or
 * (at your option) any later version.
 *
 * gnome-shell-extension-rss-feed is distributed in the hope that it will be useful,
 * but WITHOUT ANY WARRANTY; without even the implied warranty of
 * MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
 * GNU General Public License for more details.
 *
 * You should have received a copy of the GNU General Public License
 * along with gnome-shell-extension-rss-feed.  If not, see <http://www.gnu.org/licenses/>.
 */

import GLib from 'gi://GLib';

// no "Mozilla" (Anubis challenges it) and no url or "github" (Akamai drops the connection, e.g. CBC)
export const USER_AGENT = 'gnome-shell-extension-rss-feed/1.0';

// everything a query may carry unescaped, '%' included so escapes already in the url are not escaped a second time
const QUERY_RESERVED = "!#$&'()*+,;=:@/?%";

export function buildRequestUrl(url)
{
	let l2o = url.indexOf('?');

	if (l2o == -1)
		return url;

	return url.substr(0, l2o + 1) + GLib.Uri.escape_string(url.substr(l2o + 1), QUERY_RESERVED, false);
}

export function decodeBody(rawBytes, contentType)
{
	let match = contentType && contentType.match(/charset=["']?([^\s;"']+)/i);
	let encoding = match ? match[1] : 'utf-8';

	if (/^utf-?8$/i.test(encoding))
	{
		// servers send a utf-8 header whatever the file holds, so it counts only while the bytes agree with it
		try
		{
			return new TextDecoder('utf-8', { fatal : true }).decode(rawBytes);
		}
		catch
		{
			match = new TextDecoder('latin1').decode(rawBytes.subarray(0, 200)).match(/encoding=["']([^"']+)["']/i);
			if (match)
				encoding = match[1];
		}
	}

	// a label the decoder does not know is nearly always a typo on a feed that is utf-8 anyway
	try
	{
		return new TextDecoder(encoding).decode(rawBytes);
	}
	catch
	{
		return new TextDecoder().decode(rawBytes);
	}
}
