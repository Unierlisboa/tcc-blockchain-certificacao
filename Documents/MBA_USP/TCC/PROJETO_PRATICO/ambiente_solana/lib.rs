use anchor_lang::prelude::*;

declare_id!("AwFR1aEfe3JrGCbxnVk968ke5xZgYjARfD2V2jiJLTyd");

#[program]
pub mod credential_sbt {
    use super::*;

    pub fn issue_credential(
        ctx: Context<IssueCredential>,
        student_id: String,
        course: String,
    ) -> Result<()> {
        let clock = Clock::get()?;
        msg!("🚀 Credencial Emitida!");
        msg!("Estudante: {}", student_id);
        msg!("Curso: {}", course);
        msg!("Timestamp: {}", clock.unix_timestamp);
        Ok(())
    }
}

#[derive(Accounts)]
pub struct IssueCredential<'info> {
    #[account(mut)]
    pub authority: Signer<'info>,
    pub system_program: Program<'info, System>,
}
