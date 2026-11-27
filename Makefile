include $(TOPDIR)/rules.mk

PKG_NAME:=luci-app-ocean-mode
PKG_VERSION:=1.0.0
PKG_RELEASE:=13

include $(INCLUDE_DIR)/package.mk

define Package/luci-app-ocean-mode
  SECTION:=luci
  CATEGORY:=LuCI
  SUBMENU:=3. Applications
  TITLE:=Ocean Mode firewall and DNS policy
  DEPENDS:=+luci-base +luci-mod-status +dnsmasq
  PKGARCH:=all
endef

define Package/luci-app-ocean-mode/description
  Restrictive, selectable firewall and dnsmasq policy for mariners.
endef

define Build/Compile
endef

define Package/luci-app-ocean-mode/install
	$(INSTALL_DIR) $(1)/etc/config
	$(INSTALL_CONF) ./root/etc/config/ocean-mode $(1)/etc/config/ocean-mode
	$(INSTALL_DIR) $(1)/etc/init.d
	$(INSTALL_BIN) ./root/etc/init.d/ocean-mode $(1)/etc/init.d/ocean-mode
	$(INSTALL_DIR) $(1)/usr/libexec
	$(INSTALL_BIN) ./root/usr/libexec/ocean-mode $(1)/usr/libexec/ocean-mode
	$(INSTALL_DIR) $(1)/www/luci-static/resources/view
	$(INSTALL_DATA) ./htdocs/luci-static/resources/view/ocean_mode.js $(1)/www/luci-static/resources/view/ocean_mode.js
	$(INSTALL_DIR) $(1)/usr/share/luci/menu.d
	$(INSTALL_DATA) ./root/usr/share/luci/menu.d/luci-app-ocean-mode.json $(1)/usr/share/luci/menu.d/luci-app-ocean-mode.json
	$(INSTALL_DATA) ./root/usr/share/luci/menu.d/zz-luci-app-ocean-mode-firewall.json $(1)/usr/share/luci/menu.d/zz-luci-app-ocean-mode-firewall.json
	$(INSTALL_DIR) $(1)/usr/share/ucode/luci/template/status
	$(INSTALL_DATA) ./root/usr/share/ucode/luci/template/status/ocean_mode_firewall.ut $(1)/usr/share/ucode/luci/template/status/ocean_mode_firewall.ut
	$(INSTALL_DATA) ./root/usr/share/ucode/luci/template/status/ocean_mode_firewall_iptables.ut $(1)/usr/share/ucode/luci/template/status/ocean_mode_firewall_iptables.ut
	$(INSTALL_DIR) $(1)/usr/share/rpcd/acl.d
	$(INSTALL_DATA) ./root/usr/share/rpcd/acl.d/luci-app-ocean-mode.json $(1)/usr/share/rpcd/acl.d/luci-app-ocean-mode.json
endef

$(eval $(call BuildPackage,luci-app-ocean-mode))
