class AmazonDashboardPage {

    constructor(page) {
        this.page = page;
        this.toasterAlert = page.locator('.glow-toaster-content');
        this.dismissToasterAlert = page.locator('input[data-action-type="DISMISS"]');
        this.continueShoppingButton = page.getByRole("button", { name: 'Continue shopping' });
        this.searchTextBox = page.locator('#twotabsearchtextbox');
        this.autoComplete = page.locator("[id^='sac-suggestion-row-']");
        this.iphoneSearchResult  = page.locator('.a-color-state.a-text-bold', {hasText: 'iphone 17'});
        this.searchResults = page.locator("[data-component-type='s-search-result']");
        this.productTitle = page.getByText('Apple iPhone 17, US Version, 256GB, eSIM, Black- Unlocked (Renewed)', {exact: true});
        this.selectedProductTitle = page.locator('#productTitle');
        this.toastMessage =  this.page.getByRole('alert');

    }

    async goTo() {
        await this.page.goto('https://www.amazon.com/');
        await this.continueShoppingButton.click();
        this.page.getByRole("button", {name: 'Continue shopping'});
        this.page.locator('#twotabsearchtextbox')
        this.page.locator('.glow-toaster-content')
        this.page.locator("[name^='sac']")
        this.page.locator('.a-color-state.a-text-bold', {hasText: 'iphone 17'})
        this.page.getByText('abc', {exact: true})
        this.page.getByRole('alert')
        
    }

    async toasterVisible() {
        // This will not work in this use case, because toaster is loader after 3 seconds
        // if(await this.toasterAlert.isVisible()) {
        //     await this.dismissToasterAlert.click();
        // }

        // This will work as it is waiting for 3 seconds for visible state
        // await this.toasterAlert.waitFor({
        //     state: 'visible',
        //     timeout: 3000
        // });
        // if (await this.toasterAlert.isVisible()) {
        //     await this.dismissToasterAlert.click();
        // }

        // This will not work because timeout will not work on isVisible method
        // if (await this.toasterAlert.isVisible({timeout: 3000})) {
        //     await this.dismissToasterAlert.click();
        // }

        // This will work as it waits for 3 seconds
        try {
            await this.toasterAlert.waitFor({
                state: 'visible',
                timeout: 5000
            });

            await this.dismissToasterAlert.click();

        } catch {
            // Not displayed, continue
            console.log("Toaster not present");
        }
    }

    async selectItemFromSearchTextBox() {
        await this.searchTextBox.fill('iphone');

        const suggestions = this.autoComplete;
        await suggestions.first().waitFor();

        // This also works
        // await this.page.locator('[aria-label="iphone 17"]').click();

        // This also works, if we do not give exact:true -> then strict mode violation error will occur because it also considers partial text
        // await suggestions.getByRole("button", {name: 'iphone 17', exact: true}).click();

        // This also works
        // await this.page.getByText('iphone 17', {exact: true}).click();

        // This works
        const count = await this.autoComplete.count();
        for (let i=0; i<count; i++) {
            if (await suggestions.nth(i).textContent() === 'iphone 17') {
                await suggestions.nth(i).click();
                break;
            }
        }

    }

    async clickSecondProduct() {
        // This also works
        // await this.searchResults.nth(1).locator('[data-cy="title-recipe"] a').click();
        // This also works
        // const product = await this.searchResults.filter({hasText: 'iphone 17'}).first();
        // await product.locator('[data-cy="title-recipe"] a').click();

        const product = await this.searchResults.filter({ has: this.productTitle });
        console.log(await product.locator('.a-offscreen').textContent());
        await product.locator('[data-cy="title-recipe"] a').click();
    }

    async checkIframes() {
        await this.page.goto('https://rahulshettyacademy.com/AutomationPractice/');
        const iframes = await this.page.locator('iframe');
        const iframesCount = await iframes.count();
        console.log('iframes count: ', iframesCount);

        for (let i=0; i< await iframesCount; i++) {
            console.log(`Iframe ${i}: `, await iframes.nth(i).getAttribute('src'));
        }

        const playwrightIframes = this.page.frames().length;
        console.log('playwrightIframes: ', playwrightIframes);
    }

    async downloadFiles() {
        await this.page.goto('https://rahulshettyacademy.com/upload-download-test/index.html');

        // start waiting for download and click the button
        const [downloadedFile] = await Promise.all([
            this.page.waitForEvent('download'),
            this.page.getByRole('button', {name: 'Download'}).click()
        ]);

        // get downloaded filename
        const fileName = downloadedFile.suggestedFilename();
        console.log('fileName: ', fileName);

        // Save the downloaded file
        await downloadedFile.saveAs(`C:/Users/praveen.konide-cnslt/Downloads/${fileName}`);

    }

    async uploadFile() {
        const filePath = 'C:/Users/praveen.konide-cnslt/Downloads/download.xlsx'
        await this.page.goto('https://rahulshettyacademy.com/upload-download-test/index.html');
        await this.page.locator('#fileinput').setInputFiles(filePath);
        // await this.page.reload();

    }


}

module.exports = { AmazonDashboardPage };