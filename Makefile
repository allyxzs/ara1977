.PHONY: build test demo grafico serve assets check clean
build:
	./bin/ara1977 --version
test:
	node --test tests/*.test.ts
demo:
	./bin/ara1977 demo
grafico:
	./bin/ara1977 grafico assets/grafico.svg
serve:
	./bin/ara1977 serve
assets:
	python3 tools/make_assets.py
check: test
	./bin/ara1977 grafico /tmp/ara1977-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1977-grafico-check.svg
	./bin/ara1977 demo > /dev/null
	./bin/ara1977 plan exemplo/citrus.json > /dev/null
clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
