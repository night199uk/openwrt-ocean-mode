'use strict';
'require view';
'require form';
'require fs';

return view.extend({
	render: function() {
		let m, s, o;

		m = new form.Map('ocean-mode', _('Ocean Mode'),
			_('Restrict forwarded traffic and DNS resolution to selected marine services. Disable Ocean Mode to remove its policy and restore the previous dnsmasq configuration.'));

		s = m.section(form.NamedSection, 'main', 'ocean_mode', _('Policy'));
		s.anonymous = true;

		const issuesUrl = 'https://github.com/night199uk/openwrt-ocean-mode/issues';

		o = s.option(form.DummyValue, '_feedback', _('Help & feedback'));
		o.rawhtml = true;
		o.cfgvalue = function() {
			return '<div style="border-left: 4px solid #2563eb; background: rgba(37, 99, 235, 0.08); border-radius: 6px; padding: 12px 14px; line-height: 1.5;">' +
				'<strong>' + _('Need another service or found a bug?') + '</strong><br>' +
				_('Open an issue on GitHub to request a new site or domain, or to report a problem with Ocean Mode.') +
				'<br><a href="' + issuesUrl + '" target="_blank" rel="noopener noreferrer" style="font-weight: 600;">' +
				_('Open the Ocean Mode issue tracker') + '</a>' +
				'</div>';
		};

		function addGroup(id, title) {
			let group = s.option(form.DummyValue, id, title);
			group.rawhtml = true;
			group.cfgvalue = function() {
				return '<hr style="border: 0; border-top: 1px solid #ddd; margin: 15px 0; opacity: 0.6;">';
			};
		}

		function addFlags(items) {
			items.forEach(function(item) {
				s.option(form.Flag, item[0], item[1], item[2]);
			});
		}

		o = s.option(form.Flag, 'enabled', _('Ocean Mode'),
			_('Enable the restrictive firewall and DNS policy'));
		o.rmempty = false;

		addGroup('_group_weather', _('Weather & Navigation'));
		addFlags([
			[ 'predictwind', _('PredictWind'), _('Allow PredictWind services') ],
			[ 'myradar', _('MyRadar'), _('Allow MyRadar services') ],
			[ 'noaa', _('NOAA'), _('Allow NOAA services') ],
			[ 'aquamaps', _('AquaMaps'), _('Allow AquaMaps services') ],
			[ 'navionics', _('Navionics'), _('Allow Navionics and Garmin services') ],
			[ 'mapbox', _('Mapbox'), _('Allow Mapbox services') ],
			[ 'openstreetmap', _('OpenStreetMap'), _('Allow OpenStreetMap services') ],
			[ 'lyfeoffshore', _('LyfeOffshore'), _('Allow LyfeOffshore services') ],
		]);

		addGroup('_group_safety', _('Safety & Government'));
		addFlags([
			[ 'uscg', _('USCG'), _('Allow USCG services') ],
		]);

		addGroup('_group_ais', _('Marine Traffic & AIS'));
		addFlags([
			[ 'marinetraffic', _('MarineTraffic'), _('Allow MarineTraffic services') ],
			[ 'aishub', _('AIS Hub'), _('Allow AIS Hub services') ],
			[ 'aisstream', _('AISStream'), _('Allow AISStream services') ],
		]);

		addGroup('_group_messaging', _('Messaging Services'));
		addFlags([
			[ 'whatsapp', _('WhatsApp'), _('Allow WhatsApp services') ],
			[ 'signal', _('Signal'), _('Allow Signal services') ],
			[ 'messenger', _('Messenger'), _('Allow Facebook Messenger services') ],
			[ 'imessage', _('iMessage'), _('Allow iMessage services') ],
			[ 'teams', _('Microsoft Teams'), _('Allow Microsoft Teams services') ],
			[ 'epdg', _('Wi-Fi Calling (ePDG)'), _('Allow carrier Wi-Fi calling (IPsec and SIP) services') ],
			[ 'discord', _('Discord'), _('Allow Discord services') ],
		]);

		addGroup('_group_social', _('Social Media'));
		addFlags([
			[ 'noforeignland', _('NoForeignLand'), _('Allow NoForeignLand services') ],
			[ 'giphy', _('GIPHY'), _('Allow GIPHY services') ],
		]);

		addGroup('_group_news', _('News & Media'));
		addFlags([
			[ 'bbc', _('BBC'), _('Allow BBC News services') ],
			[ 'youtube', _('YouTube'), _('Allow YouTube services') ],
		]);

		addGroup('_group_infrastructure', _('Infrastructure Services'));
		addFlags([
			[ 'victron', _('Victron VRM'), _('Allow Victron VRM services') ],
		]);

		addGroup('_group_custom', _('Custom Domains'));
		o = s.option(form.DynamicList, 'custom_domains', _('Additional domains'),
			_('Add any other domains you need. Enter the base domain, for example example.com. Subdomains are included automatically. If a service is missing, request it on the Ocean Mode issue tracker.'));
		o.datatype = 'hostname';
		o.placeholder = 'example.com';
		o.rmempty = true;

		return m.render();
	},

	handleSaveApply: function(ev, mode) {
		document.addEventListener('uci-applied', function() {
			fs.exec('/etc/init.d/ocean-mode', [ 'reload' ]);
		}, { once: true });

		return this.super('handleSaveApply', [ev, mode]);
	},
});
