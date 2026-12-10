export class login {
    constructor(page) {
        this.page = page;
        this.email = page.getByPlaceholder('Email');
        this.pass = page.getByPlaceholder('Password');
        this.btn = page.getByRole('button', { name: 'Login' });
    }

    async fillLogin() {
        await this.email.fill('demo@demo.com');
        await this.pass.fill('demo');
        await this.btn.click();
    }
}