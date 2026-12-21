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

import Clutter from 'gi://Clutter';
import GObject from 'gi://GObject';
import Pango from 'gi://Pango';
import St from 'gi://St';
import * as PopupMenu from 'resource:///org/gnome/shell/ui/popupMenu.js';

export const RssEmptyState = GObject.registerClass(
class RssEmptyState extends PopupMenu.PopupBaseMenuItem
{
	_init(onAddFeeds)
	{
		super._init({ reactive : false, can_focus : false, style_class : 'rss-empty-state' });

		// St flags a non-reactive row as insensitive and the theme then greys out its button too
		this.remove_style_pseudo_class('insensitive');

		// St.BoxLayout lost `vertical` in GNOME 51 and has `orientation` only since 48, the layout manager works on all of them
		let box = new St.BoxLayout({ x_expand : true, style_class : 'rss-empty-state-box' });
		box.layout_manager.orientation = Clutter.Orientation.VERTICAL;

		box.add_child(new St.Icon(
		{
			icon_name : 'application-rss+xml-symbolic',
			icon_size : 48,
			x_align : Clutter.ActorAlign.CENTER,
			opacity : 128,
		}));

		box.add_child(new St.Label(
		{
			text : 'No feeds yet',
			x_align : Clutter.ActorAlign.CENTER,
			style_class : 'rss-empty-state-title',
		}));

		let text = new St.Label(
		{
			text : 'Add the RSS or Atom feeds you want to follow, or import them from an OPML file.',
			x_align : Clutter.ActorAlign.CENTER,
			style_class : 'rss-empty-state-text',
			opacity : 128,
		});
		text.clutter_text.line_wrap = true;
		text.clutter_text.ellipsize = Pango.EllipsizeMode.NONE;
		box.add_child(text);

		let button = new St.Button(
		{
			label : 'Add feeds',
			style_class : 'button default rss-empty-state-button',
			x_align : Clutter.ActorAlign.CENTER,
			can_focus : true,
		});
		button.connect('clicked', () => onAddFeeds());
		box.add_child(button);

		this.add_child(box);
	}
});
