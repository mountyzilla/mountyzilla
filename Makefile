SRC := $(sort $(wildcard src/*.js))

mz.user.js: $(SRC) FORCE
	cat $(SRC) > $@.tmp && mv $@.tmp $@

FORCE:
.PHONY: FORCE
